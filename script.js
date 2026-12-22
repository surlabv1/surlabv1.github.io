import * as THREE from "three";

import { OrbitControls } from "three/addons/controls/OrbitControls.js";

import { TransformControls } from "three/addons/controls/TransformControls.js";

import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { toCreasedNormals } from "three/addons/utils/BufferGeometryUtils.js";
// ======================================
// DRONE PARÇA BİLGİLERİ
// ======================================

const droneParts = [];

// Parça türüne göre bilgiler: [Türkçe, İngilizce]
const PART_TYPES = {
    "Gövde": { icon: "🚁", en: "Body",
        description: ["Tüm parçaların bağlandığı ana gövde.", "The main frame that all parts attach to."],
        function: ["Parçaları taşır ve korur.", "Carries and protects the parts."],
        location: ["Merkez", "Center"] },
    "Kol": { icon: "📏", en: "Arm",
        description: ["Motoru gövdeye bağlayan kol.", "The arm that connects a motor to the body."],
        function: ["Motoru ve pervane koruyucuyu taşır.", "Holds the motor and propeller guard."],
        location: ["Gövde ile motor arası", "Between body and motor"] },
    "Kamera": { icon: "📷", en: "Camera",
        description: ["Dronun ön kamerası.", "The drone's front camera."],
        function: ["Görüntü ve video çeker.", "Captures photos and video."],
        location: ["Ön taraf", "Front"] },
    "Motor": { icon: "⚙️", en: "Motor",
        description: ["Pervaneyi döndüren motor.", "The motor that spins the propeller."],
        function: ["İtki için pervaneyi döndürür.", "Spins the propeller to create thrust."],
        location: ["Kol ucu", "End of arm"] },
    "Pervane": { icon: "🌀", en: "Propeller",
        description: ["Motorun üzerine takılan pervane.", "The propeller mounted on the motor."],
        function: ["Havayı iterek dronu kaldırır.", "Pushes air to lift the drone."],
        location: ["Motorun üstü", "Top of motor"] },
    "Pervane koruyucu": { icon: "⭕", en: "Propeller guard",
        description: ["Pervaneyi çevreleyen koruyucu halka.", "The protective ring around the propeller."],
        function: ["Pervaneyi darbelerden korur.", "Protects the propeller from impacts."],
        location: ["Pervanenin çevresi", "Around the propeller"] },
    "Destek ayağı": { icon: "🦵", en: "Support leg",
        description: ["Gövdenin altındaki destek ayağı.", "A support leg under the body."],
        function: ["İnişte gövdeyi destekler.", "Supports the body on landing."],
        location: ["Gövdenin altı", "Under the body"] }
};
const SIDES = { "ön sol": "front left", "ön sağ": "front right", "arka sol": "rear left", "arka sağ": "rear right" };
const EN_EXTRA = {};

function registerPart(name) {
    const [, type, side] = name.match(/^(.*?)(?: \((.*)\))?$/);
    const data = PART_TYPES[type] || PART_TYPES["Gövde"];
    EN_EXTRA[name] = data.en + (side ? " (" + SIDES[side] + ")" : "");
    ["description", "function", "location"].forEach(key => { EN_EXTRA[data[key][0]] = data[key][1]; });
    droneParts.push({
        id: name, name,
        number: String(droneParts.length + 1).padStart(2, "0"),
        icon: data.icon,
        description: data.description[0],
        function: data.function[0],
        location: data.location[0]
    });
}

// ======================================
// ÇEVİRİ YARDIMCISI (index.html içindeki I18N ile çalışır)
// ======================================

const isEn = () => !!window.I18N && window.I18N.lang === "en";
const t = text => (isEn() && EN_EXTRA[text]) || (window.I18N ? window.I18N.t(text) : text);
const tx = (tr, en) => (isEn() ? en : tr);

// ======================================
// HTML ELEMANLARI
// ======================================

const canvas = document.getElementById("tello3d");
const stage = document.querySelector(".stage");
const partList = document.getElementById("partList");
const partDetail = document.getElementById("partDetail");

if (!canvas || !stage || !partList || !partDetail) {
    throw new Error("3D model HTML elemanları bulunamadı.");
}

// ======================================
// THREE.JS SAHNE
// ======================================

const scene = new THREE.Scene();

scene.background = new THREE.Color(0x15161a);

scene.fog = new THREE.Fog(0x15161a, 12, 30);

// KAMERA

const camera = new THREE.PerspectiveCamera(
    45,
    1,
    0.1,
    100
);

camera.position.set(5,4,6);

// RENDERER

const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true
});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio, 2)
);

renderer.shadowMap.enabled = false;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

renderer.outputColorSpace = THREE.SRGBColorSpace;

// IŞIKLANDIRMA

const ambient = new THREE.AmbientLight(
    0xffffff,
    1.7
);

scene.add(ambient);

const mainLight = new THREE.DirectionalLight(
    0xffffff,
    3
);

mainLight.position.set(5,8,5);
mainLight.castShadow = false;

scene.add(mainLight);

const blueLight = new THREE.PointLight(
    0xff6a0,18,15
);

blueLight.position.set(-4, 3, -3);

scene.add(blueLight);

// ZEMİN

const grid = new THREE.GridHelper(
    14,28,0xff6a00,
    0x2e2b29
);

scene.add(grid);

// TEMA (açık/koyu)

function applyTheme(name) {
    const light = name === "light";
    scene.background = new THREE.Color(light ? 0xf3ede8 : 0x15161a);
    scene.fog.color.copy(scene.background);
}

applyTheme(window.I18N ? window.I18N.theme : "dark");
window.addEventListener("themechange", e => applyTheme(e.detail.theme));

// KAMERA KONTROLÜ

const orbit = new OrbitControls(
    camera,
    renderer.domElement
);

orbit.enableDamping = true;
orbit.dampingFactor = 0.06;

orbit.target.set(0, 0.4, 0);
orbit.minDistance = 3;
orbit.maxDistance = 15;

// ======================================
// PARÇA YÖNETİMİ
// ======================================

let placedParts = [];
let selectedObject = null;

// ======================================
// GLB MODEL YÜKLEME
// ======================================

// Optimize edilmiş SurLab modeli; index.html ile aynı klasörde bulunmalıdır.
const GLB_URL = "./Tello_Drone.glb";
const MODEL_SIZE = 2.47;

const templates = new Map(); // ad -> { geometry, material, home, away }
let snapDistance = 0.15;

const loadingBox = document.createElement("div");
loadingBox.className = "model-loading";
loadingBox.setAttribute("data-i18n-skip", "");
let loadState = { type: "progress", percent: 0 };

function renderLoading() {
    if (loadState.type === "done") return;

    if (loadState.type === "progress") {
        loadingBox.textContent = isEn()
            ? "Loading SurLab model… " + loadState.percent + "%"
            : "SurLab modeli yükleniyor… %" + loadState.percent;
    } else if (loadState.type === "no-mesh") {
        loadingBox.textContent = t("GLB dosyasında görüntülenecek 3D model bulunamadı.");
    } else if (loadState.type === "error") {
        loadingBox.textContent = t("Model yüklenemedi. Tello_Drone.glb dosyasının index.html ile aynı klasörde olduğunu kontrol edin.");
    }
}

renderLoading();
stage.appendChild(loadingBox);

function buildTemplates(gltf) {
    gltf.scene.updateMatrixWorld(true);
    const all = new THREE.Box3().setFromObject(gltf.scene);
    const center = all.getCenter(new THREE.Vector3());
    const size = all.getSize(new THREE.Vector3());
    const scale = MODEL_SIZE / Math.max(size.x, size.y, size.z);

    gltf.scene.traverse(object => {
        if (!object.isMesh) return;
        const raw = object.geometry.clone().applyMatrix4(object.matrixWorld);
        const geometry = toCreasedNormals(raw, Math.PI / 6);
        geometry.computeBoundingBox();
        const middle = geometry.boundingBox.getCenter(new THREE.Vector3());
        geometry.translate(-middle.x, -middle.y, -middle.z);
        geometry.scale(scale, scale, scale);

        const home = middle.sub(center).multiplyScalar(scale);
        home.y += 0.8;
        const offset = object.userData.explode || [0,100,0];
        const away = new THREE.Vector3(...offset).multiplyScalar(scale).add(home);

        const name = object.userData.name || object.name;
        templates.set(name, { geometry, material: object.material, home, away });
        registerPart(name);
    });
}

// Dosyayı her açılışta sunucuya "değişti mi?" diye sorarak indirir.
// Değişmediyse sunucu 304 döner ve eski kopya kullanılır (tekrar indirilmez);
// değiştiyse yeni dosya otomatik gelir. Elle ?v= numarası artırmaya gerek yok.
async function fetchGlb(url, onProgress) {

    const response = await fetch(url, { cache: "no-cache" });

    if (!response.ok) {
        throw new Error("HTTP " + response.status);
    }

    const total = Number(response.headers.get("content-length")) || 0;

    if (!response.body || !total) {
        return response.arrayBuffer();
    }

    const reader = response.body.getReader();
    const chunks = [];
    let loaded = 0;

    while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
        loaded += value.length;
        onProgress(Math.min(100, Math.round((loaded / total) * 100)));
    }

    const buffer = new Uint8Array(loaded);
    let offset = 0;
    for (const chunk of chunks) {
        buffer.set(chunk, offset);
        offset += chunk.length;
    }

    return buffer.buffer;
}

function loadModel() {

    const fail = error => {
        loadState = { type: "error" };
        renderLoading();
        loadingBox.classList.add("error");
        return error;
    };

    return new Promise((resolve, reject) => {
        const loader = new GLTFLoader();

        const finish = gltf => {
            buildTemplates(gltf);
            if (!templates.size) {
                loadState = { type: "no-mesh" };
                renderLoading();
                loadingBox.classList.add("error");
                reject(new Error("GLB içinde mesh bulunamadı"));
                return;
            }
            loadState = { type: "done" };
            loadingBox.remove();
            resolve();
        };

        fetchGlb(GLB_URL, percent => {
            loadState = { type: "progress", percent };
            renderLoading();
        }).then(buffer => {

            loader.parse(buffer, "./", finish, error => reject(fail(error)));

        }).catch(() => {

            // Yedek: fetch/stream desteklemeyen veya hata veren tarayıcılar için
            // klasik yükleme. Önbelleği aşmak için dosya adının sonuna zaman damgası eklenir.
            loader.load(
                GLB_URL + "?t=" + Date.now(),
                finish,
                event => {
                    if (event.total > 0) {
                        loadState = { type: "progress", percent: Math.round((event.loaded / event.total) * 100) };
                        renderLoading();
                    }
                },
                error => reject(fail(error))
            );
        });
    });
}

// ======================================
// 3D PARÇA OLUŞTURMA
// ======================================

function createPartModel(partId) {

    const template = templates.get(partId);
    const group = new THREE.Group();

    group.userData.partId = partId;
    group.userData.instanceId = THREE.MathUtils.generateUUID();
    group.userData.target = null;

    const mesh = new THREE.Mesh(template.geometry, template.material.clone());
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);

    return group;
}

function isRemoved(group) {
    const position = group.userData.target || group.position;
    return position.distanceTo(templates.get(group.userData.partId).home) >= snapDistance;
}

function setRemoved(group, removed) {
    const template = templates.get(group.userData.partId);
    group.userData.target = (removed ? template.away : template.home).clone();
    if (!removed) {
        group.rotation.set(0,0,0);
        group.scale.set(1,1,1);
    }
}

function setAllRemoved(removed) {
    placedParts.forEach(group => setRemoved(group, removed));
    if (selectedObject) showPart(selectedObject.userData.partId);
}

// ======================================
// PARÇAYI SAHNEYE EKLE
// ======================================

function addPart(partId, position) {

    const info = droneParts.find(
        part => part.id === partId
    );

    if (!info) return;

    const group = createPartModel(partId);

    group.position.copy(templates.get(partId).home);
    if (position) group.position.set(...position);

    scene.add(group);

    placedParts.push(group);

    updatePartCount();

    selectPart(group);

    return group;
}

// ======================================
// BAŞLANGIÇ DRONE MODELİ
// ======================================

function createInitialDrone() {

    loadModel().then(() => {
        droneParts.forEach(part => addPart(part.id));
        createPartList();
        deselect();
    }).catch(() => {});
}

// ======================================
// TRANSFORM CONTROLS
// ======================================

const transform = new TransformControls(
    camera,
    renderer.domElement
);

scene.add(transform.getHelper());

transform.setMode("translate");

transform.setSpace("world");

transform.addEventListener(
    "dragging-changed",
    event => {
        orbit.enabled = !event.value;
        if (event.value) {
            gizmoUsed = true;
            if (selectedObject) selectedObject.userData.target = null;
        } else if (selectedObject) {
            if (transform.mode === "translate" && !isRemoved(selectedObject)) {
                setRemoved(selectedObject, false);
            }
            showPart(selectedObject.userData.partId);
        }
    }
);

function deselect() {
    transform.detach();
    selectedObject = null;
    renderEmptyDetail();
    updatePartListActive(null);
    const name = document.getElementById("selectedName");
    if (name) name.textContent = t("Yok");
}

function selectPart(object) {

    if (!object) return;

    selectedObject = object;

    transform.attach(object);

    const id = object.userData.partId;

    showPart(id);

    updatePartListActive(id);

    const name = document.getElementById("selectedName");

    if (name) {
        const info = droneParts.find(p => p.id === id);
        name.textContent = info ? t(info.name) : id;
    }
}

// ======================================
// PARÇA DETAY PANELİ
// ======================================

let detailPartId = null;

function renderEmptyDetail() {

    detailPartId = null;

    partDetail.innerHTML = `
        <p class="part-detail-empty">
            ${t("Bir parça seçerek özelliklerini görüntüleyebilirsin.")}
        </p>
    `;
}

function showPart(id) {

    const info = droneParts.find(
        part => part.id === id
    );

    if (!info) return;

    detailPartId = id;

    partDetail.innerHTML = `
        <small>${t("PARÇA")} / ${info.number}</small>

        <h3>${info.icon} ${t(info.name)}</h3>

        <p>${t(info.description)}</p>

        <div class="detail-info">
            <span>${t("GÖREV")}</span>
            <b>${t(info.function)}</b>
        </div>

        <div class="detail-info">
            <span>${t("KONUM")}</span>
            <b>${t(info.location)}</b>
        </div>

        <div class="part-detail-meta">
            ${t("SAHNEDEKİ PARÇA SAYISI:")}
            <b>${placedParts.filter(
                p => p.userData.partId === id
            ).length}</b>
        </div>
    `;

    const group = selectedObject && selectedObject.userData.partId === id ? selectedObject : null;
    if (group) {
        const action = document.createElement("button");
        action.className = "part-button";
        action.textContent = isRemoved(group) ? tx("Parçayı tak", "Attach part") : tx("Parçayı sök", "Remove part");
        action.addEventListener("click", () => {
            setRemoved(group, !isRemoved(group));
            showPart(id);
        });
        partDetail.appendChild(action);
    }
}

function updatePartListActive(id) {

    document.querySelectorAll(
        "#partList button"
    ).forEach(button => {

        button.classList.toggle(
            "active",
            button.dataset.id === id
        );

    });
}

// ======================================
// PARÇA KÜTÜPHANESİ
// ======================================

function createPartList() {

    partList.innerHTML = "";

    droneParts.forEach(part => {

        const button = document.createElement("button");

        button.className = "part-button";
        button.dataset.id = part.id;
        button.draggable = true;

        button.innerHTML = `
            <span>${part.icon}</span>
            <span>${part.number} / ${t(part.name)}</span>
            <span>›</span>
        `;

        button.addEventListener("click", () => {

            const existing = placedParts.find(p => p.userData.partId === part.id);
            if (existing) selectPart(existing);
            else addPart(part.id);

        });

        button.addEventListener("dragstart", event => {

            event.dataTransfer.setData(
                "text/plain",
                part.id
            );

            event.dataTransfer.effectAllowed = "copy";

        });

        partList.appendChild(button);

    });
}

// ======================================
// PARÇA SAYISI
// ======================================

function updatePartCount() {

    const count = document.getElementById("partCount");

    if (count) {
        count.textContent = placedParts.length;
    }
}

// ======================================
// 3D PARÇA SEÇİMİ
// ======================================

const raycaster = new THREE.Raycaster();

const pointer = new THREE.Vector2();

let downPos = null;
let gizmoUsed = false;

stage.tabIndex = 0;

canvas.addEventListener("pointerdown", event => {
    downPos = { x: event.clientX, y: event.clientY };
    stage.focus({ preventScroll: true });
});

// Seçim yalnızca "tıklama" ise yapılır; kamerayı döndürmek seçimi kaldırmaz.
canvas.addEventListener("pointerup", event => {
    if (gizmoUsed) { gizmoUsed = false; return; }
    if (event.button !== 0 || !downPos) return;
    const moved = Math.hypot(event.clientX - downPos.x, event.clientY - downPos.y);
    downPos = null;
    if (moved > 5) return;
    pickAt(event);
});

function pickAt(event) {

    if (transform.dragging) return;

    const rect = canvas.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const objects = [];

    placedParts.forEach(group => {
        group.traverse(child => {
            if (child.isMesh) objects.push(child);
        });
    });

    const hits = raycaster.intersectObjects(
        objects,
        false
    );

    if (hits.length > 0) {

        let object = hits[0].object;

        while (
            object &&
            !object.userData.partId
        ) {
            object = object.parent;
        }

        if (object) {
            selectPart(object);
        }

    } else if (!transform.dragging) {

        deselect();

    }

}

// ======================================
// 3D SAHNEYE SÜRÜKLE-BIRAK
// ======================================

const dropPlane = new THREE.Plane(
    new THREE.Vector3(0,1,0),
    -0.6
);

stage.addEventListener("dragover", event => {

    event.preventDefault();

    stage.classList.add("drag-over");

});

stage.addEventListener("dragleave", event => {

    if (!stage.contains(event.relatedTarget)) {
        stage.classList.remove("drag-over");
    }

});

stage.addEventListener("drop", event => {

    event.preventDefault();

    stage.classList.remove("drag-over");

    const partId = event.dataTransfer.getData(
        "text/plain"
    );

    if (!droneParts.some(p => p.id === partId)) return;

    const rect = canvas.getBoundingClientRect();

    pointer.x =
        ((event.clientX - rect.left) / rect.width) * 2 - 1;

    pointer.y =
        -((event.clientY - rect.top) / rect.height) * 2 + 1;

    raycaster.setFromCamera(pointer, camera);

    const intersection = new THREE.Vector3();

    if (raycaster.ray.intersectPlane(
        dropPlane,
        intersection
    )) {

        addPart(partId, [
            intersection.x,
            0.6,
            intersection.z
        ]);

    }

});

// ======================================
// MONTAJ ARAÇ ÇUBUĞU
// ======================================

const toolbar = document.createElement("div");

toolbar.className = "model-toolbar";

const TOOLBAR_BUTTONS = [
    { mode: "translate", label: "↔ Taşı", active: true },
    { mode: "rotate", label: "⟳ Döndür" },
    { mode: "scale", label: "⤢ Boyut" },
    { id: "removeAll", label: "Tümünü sök" },
    { id: "attachAll", label: "Tümünü tak" },
    { id: "deletePart", label: "× Sil" },
    { id: "resetCamera", label: "⌖ Kamera" },
    { id: "saveProject", label: "↓ Kaydet" },
    { id: "loadProject", label: "↑ Yükle" }
];

TOOLBAR_BUTTONS.forEach(item => {

    const button = document.createElement("button");

    if (item.mode) button.dataset.mode = item.mode;
    if (item.id) button.id = item.id;
    if (item.active) button.classList.add("active");

    button.dataset.label = item.label;

    toolbar.appendChild(button);
});

EN_EXTRA["Tümünü sök"] = "Remove all";
EN_EXTRA["Tümünü tak"] = "Attach all";

function updateToolbarLabels() {

    toolbar.querySelectorAll("button").forEach(button => {
        button.textContent = t(button.dataset.label);
    });
}

updateToolbarLabels();

stage.appendChild(toolbar);

toolbar.querySelectorAll("[data-mode]").forEach(button => {

    button.addEventListener("click", () => {

        const mode = button.dataset.mode;

        transform.setMode(mode);

        toolbar.querySelectorAll("[data-mode]").forEach(btn => {
            btn.classList.toggle("active", btn === button);
        });

    });

});

document.getElementById("removeAll").addEventListener("click", () => setAllRemoved(true));
document.getElementById("attachAll").addEventListener("click", () => setAllRemoved(false));

// ======================================
// PARÇA SİLME
// ======================================

function deleteSelectedPart() {

    if (!selectedObject) return;

    transform.detach();

    scene.remove(selectedObject);

    placedParts = placedParts.filter(
        part => part !== selectedObject
    );

    selectedObject = null;

    renderEmptyDetail();
    updatePartListActive(null);

    const name = document.getElementById("selectedName");

    if (name) name.textContent = t("Yok");

    updatePartCount();

}

document.getElementById("deletePart").addEventListener(
    "click",
    deleteSelectedPart
);

window.addEventListener("keydown", event => {

    const tag = document.activeElement?.tagName;

    if (
        event.key === "Delete" &&
        stage.contains(document.activeElement) &&
        tag !== "INPUT" &&
        tag !== "TEXTAREA"
    ) {
        deleteSelectedPart();
    }

});

// ======================================
// KAMERA SIFIRLAMA
// ======================================

function resetCamera() {

    camera.position.set(5,4,6);

    orbit.target.set(0, 0.4, 0);

    orbit.update();

}

document.getElementById("resetCamera").addEventListener(
    "click",
    resetCamera
);

// ======================================
// PROJE KAYDETME
// ======================================

function saveProject() {

    const project = {

        title: "SurLab 3D ASSEMBLY",

        version: 1,

        parts: placedParts.map(part => ({

            id: part.userData.partId,

            position: (part.userData.target || part.position).toArray(),

            rotation: [
                part.rotation.x,
                part.rotation.y,
                part.rotation.z
            ],

            scale: part.scale.toArray()

        }))

    };

    const blob = new Blob(
        [JSON.stringify(project, null, 2)],
        { type: "application/json" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "surlab-montaj.json";

    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);

}

document.getElementById("saveProject").addEventListener(
    "click",
    saveProject
);

// ======================================
// PROJE YÜKLEME
// ======================================

const fileInput = document.createElement("input");

fileInput.type = "file";
fileInput.accept = ".json,application/json";
fileInput.hidden = true;

stage.appendChild(fileInput);

document.getElementById("loadProject").addEventListener(
    "click",
    () => fileInput.click()
);

fileInput.addEventListener("change", async () => {

    const file = fileInput.files[0];

    if (!file) return;

    try {

        const project = JSON.parse(
            await file.text()
        );

        if (
            !project ||
            !Array.isArray(project.parts) ||
            project.parts.length > 200
        ) {
            throw new Error(t("Geçersiz proje dosyası."));
        }

        const validIds = droneParts.map(p => p.id);

        const validParts = project.parts.filter(part =>
            validIds.includes(part.id) &&
            Array.isArray(part.position) &&
            part.position.length === 3 &&
            part.position.every(Number.isFinite) &&
            Array.isArray(part.rotation) &&
            part.rotation.length === 3 &&
            part.rotation.every(Number.isFinite) &&
            Array.isArray(part.scale) &&
            part.scale.length === 3 &&
            part.scale.every(Number.isFinite) &&
            part.scale.every(value =>
                value > 0 && value <= 20
            )
        );

        if (!validParts.length) {
            throw new Error(t("Geçersiz proje dosyası."));
        }

        transform.detach();

        placedParts.forEach(part => {
            scene.remove(part);
        });

        placedParts = [];
        selectedObject = null;

        validParts.forEach(data => {

            const part = addPart(
                data.id,
                data.position
            );

            part.rotation.set(...data.rotation);
            part.scale.set(...data.scale);

        });

        updatePartCount();

        if (placedParts.length) {
            selectPart(placedParts[0]);
        }

        alert(t("Montaj projesi yüklendi."));

    } catch (error) {

        alert(t("Proje yüklenemedi:") + " " + error.message);

    }

    fileInput.value = "";

});

// ======================================
// CANVAS BOYUTLANDIRMA
// ======================================

function resizeRenderer() {

    const width = stage.clientWidth;
    const height = stage.clientHeight;

    if (!width || !height) return;

    camera.aspect = width / height;

    camera.updateProjectionMatrix();

    renderer.setSize(width, height, false);

}

const resizeObserver = new ResizeObserver(
    resizeRenderer
);

resizeObserver.observe(stage);

resizeRenderer();

// ======================================
// ANİMASYON
// ======================================

let stageVisible = true;

new IntersectionObserver(entries => {
    stageVisible = entries[0].isIntersecting;
}).observe(stage);

function animate() {

    requestAnimationFrame(animate);

    if (!stageVisible || document.hidden) return;

    placedParts.forEach(group => {
        const target = group.userData.target;
        if (target) {
            group.position.lerp(target, 0.12);
            if (group.position.distanceTo(target) < 0.001) {
                group.position.copy(target);
                group.userData.target = null;
            }
        }
        group.children[0].material.emissive.set(group === selectedObject ? 0xb34700 : 0x000000);
    });

    orbit.update();

    renderer.render(scene, camera);

}

animate();

// ======================================
// DİL DEĞİŞİMİ (TR/EN)
// ======================================

window.addEventListener("langchange", () => {

    createPartList();

    updatePartListActive(
        selectedObject ? selectedObject.userData.partId : null
    );

    updateToolbarLabels();

    renderLoading();

    const name = document.getElementById("selectedName");

    if (selectedObject) {
        const id = selectedObject.userData.partId;
        const info = droneParts.find(p => p.id === id);

        showPart(id);

        if (name && info) name.textContent = t(info.name);
    } else {
        if (name) name.textContent = t("Yok");
        renderEmptyDetail();
    }
});

// ======================================
// BAŞLAT
// ======================================
// ======================================
// SİSTEMİ BAŞLAT
// ======================================

console.log("Script başlatıldı.");

createPartList();

createInitialDrone();

updatePartCount();

console.log("3D sistem hazır.");