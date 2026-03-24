const STORAGE_KEY = "collection-studio-v2";

const i18n = {
  da: {
    appTitle: "Collection Studio",
    appSubtitle: "En fleksibel samlings-app med egne felter, faner, visninger og adgangsroller.",
    newCollection: "Ny samling",
    resetDemo: "Nulstil demo",
    collections: "Samlinger",
    selectCollection: "Vaelg samling",
    items: "Elementer",
    fields: "Felter",
    sharing: "Adgang",
    settings: "Opsaetning",
    overview: "Overblik",
    addItem: "Tilfoej element",
    edit: "Rediger",
    delete: "Slet",
    duplicate: "Dupliker",
    close: "Luk",
    cancel: "Annuller",
    save: "Gem",
    name: "Navn",
    description: "Beskrivelse",
    icon: "Ikon",
    defaultView: "Standardvisning",
    language: "Sprog",
    rolePreview: "Vis som rolle",
    owner: "Ejer",
    editor: "Redaktoer",
    contributor: "Bidragyder",
    viewer: "Laeser",
    locked: "Laast",
    unlocked: "Aaben",
    lockCollection: "Laas samling",
    unlockCollection: "Laas op",
    grid: "Kort",
    list: "Liste",
    table: "Tabel",
    search: "Soeg",
    noCollections: "Ingen samlinger endnu.",
    noItems: "Ingen elementer i samlingen endnu.",
    noFields: "Ingen felter endnu.",
    noShares: "Ingen delte brugere endnu.",
    noImages: "Ingen billeder.",
    itemDetails: "Elementdetaljer",
    createCollection: "Opret samling",
    editCollection: "Rediger samling",
    createItem: "Opret element",
    editItem: "Rediger element",
    addField: "Tilfoej felt",
    editField: "Rediger felt",
    addTab: "Tilfoej fane",
    editTab: "Rediger fane",
    addAccess: "Tilfoej adgang",
    editAccess: "Rediger adgang",
    tabName: "Fanenavn",
    fieldType: "Felttype",
    required: "Obligatorisk",
    unique: "Unik vaerdi",
    showInList: "Vis i oversigt",
    options: "Muligheder",
    tab: "Fane",
    min: "Minimum",
    max: "Maksimum",
    user: "Bruger eller e-mail",
    canManageCollections: "Maa administrere samlinger",
    imageUrl: "Billed-URL",
    imageCaption: "Billedtekst",
    addImage: "Tilfoej billede",
    helper: "Data gemmes lokalt i browseren i denne version.",
    lockedHint: "Samlingen er laast for den valgte rolle.",
    created: "Oprettet",
    updated: "Opdateret",
    schemaHint: "Byg hver samling med egne felter og faner.",
    sharingHint: "Del en samling og vaelg rettigheder pr. bruger.",
    settingsHint: "Tilpas navn, sprog, standardvisning og laasning.",
    detail: "Detalje",
    resetConfirm: "Vil du nulstille demo-data?",
    deleteConfirm: "Vil du slette dette?",
    duplicateSuffix: "Kopi",
    imageCount: "Billeder",
    tabType: "Formaal",
    detailTab: "Detalje",
    galleryTab: "Galleri",
    statsTab: "Statistik",
    invalidRequired: "Udfyld alle obligatoriske felter.",
    invalidUnique: "Et felt markeret som unikt indeholder allerede denne vaerdi.",
    invalidNumber: "Et talfelt indeholder en ugyldig vaerdi.",
    invalidRange: "Et felt ligger uden for tilladt interval.",
    english: "Engelsk",
    danish: "Dansk"
  },
  en: {
    appTitle: "Collection Studio",
    appSubtitle: "A flexible collection app with custom fields, tabs, views and access roles.",
    newCollection: "New collection",
    resetDemo: "Reset demo",
    collections: "Collections",
    selectCollection: "Select collection",
    items: "Items",
    fields: "Fields",
    sharing: "Access",
    settings: "Settings",
    overview: "Overview",
    addItem: "Add item",
    edit: "Edit",
    delete: "Delete",
    duplicate: "Duplicate",
    close: "Close",
    cancel: "Cancel",
    save: "Save",
    name: "Name",
    description: "Description",
    icon: "Icon",
    defaultView: "Default view",
    language: "Language",
    rolePreview: "Preview role",
    owner: "Owner",
    editor: "Editor",
    contributor: "Contributor",
    viewer: "Viewer",
    locked: "Locked",
    unlocked: "Open",
    lockCollection: "Lock collection",
    unlockCollection: "Unlock",
    grid: "Cards",
    list: "List",
    table: "Table",
    search: "Search",
    noCollections: "No collections yet.",
    noItems: "No items in this collection yet.",
    noFields: "No fields yet.",
    noShares: "No shared users yet.",
    noImages: "No images.",
    itemDetails: "Item details",
    createCollection: "Create collection",
    editCollection: "Edit collection",
    createItem: "Create item",
    editItem: "Edit item",
    addField: "Add field",
    editField: "Edit field",
    addTab: "Add tab",
    editTab: "Edit tab",
    addAccess: "Add access",
    editAccess: "Edit access",
    tabName: "Tab name",
    fieldType: "Field type",
    required: "Required",
    unique: "Unique value",
    showInList: "Show in overview",
    options: "Options",
    tab: "Tab",
    min: "Minimum",
    max: "Maximum",
    user: "User or email",
    canManageCollections: "Can manage collections",
    imageUrl: "Image URL",
    imageCaption: "Caption",
    addImage: "Add image",
    helper: "Data is stored locally in the browser in this version.",
    lockedHint: "This collection is locked for the selected role.",
    created: "Created",
    updated: "Updated",
    schemaHint: "Build each collection with its own fields and tabs.",
    sharingHint: "Share a collection and choose permissions per user.",
    settingsHint: "Adjust name, language, default view and locking.",
    detail: "Detail",
    resetConfirm: "Reset demo data?",
    deleteConfirm: "Delete this item?",
    duplicateSuffix: "Copy",
    imageCount: "Images",
    tabType: "Purpose",
    detailTab: "Detail",
    galleryTab: "Gallery",
    statsTab: "Stats",
    invalidRequired: "Please fill all required fields.",
    invalidUnique: "A field marked unique already has this value.",
    invalidNumber: "A numeric field contains an invalid value.",
    invalidRange: "A field is outside the allowed range.",
    english: "English",
    danish: "Danish"
  }
};

const FIELD_TYPES = [["text","Text"],["textarea","Long text"],["number","Integer"],["decimal","Decimal"],["currency","Currency"],["year","Year"],["date","Date"],["boolean","Yes/No"],["select","Single select"],["multiselect","Multi select"],["tags","Tags"],["location","Location"],["url","URL"]];
const TAB_TYPES = [["detail","detailTab"],["gallery","galleryTab"],["stats","statsTab"]];
const ROLES = ["owner","editor","contributor","viewer"];

let state = loadState();

function uid(prefix){return `${prefix}_${Math.random().toString(36).slice(2,10)}`;}
function now(){return new Date().toISOString();}
function text(key){return i18n[state.ui.language][key] || key;}
function clone(value){return JSON.parse(JSON.stringify(value));}
function activeCollection(){return state.collections.find((item)=>item.id===state.ui.activeCollectionId) || null;}
function activeItem(collection){return collection.items.find((item)=>item.id===state.ui.activeItemId) || null;}
function saveState(){localStorage.setItem(STORAGE_KEY, JSON.stringify(state));}
function setState(mutator){mutator(state); saveState(); render();}
function escapeHtml(value){return String(value ?? "").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#039;");}
function formatValue(value, type){if(value===""||value===null||value===undefined)return "-"; if(type==="boolean") return value ? "Yes" : "No"; if(Array.isArray(value)) return value.join(", "); return String(value);}
function formatDate(value){if(!value)return ""; return new Intl.DateTimeFormat(state.ui.language==="da"?"da-DK":"en-US",{dateStyle:"medium",timeStyle:"short"}).format(new Date(value));}
function canManageCollection(){return state.ui.rolePreview==="owner";}
function canEditItems(collection){if(collection.locked && state.ui.rolePreview!=="owner") return false; return ["owner","editor","contributor"].includes(state.ui.rolePreview);}
function canEditSchema(collection){if(collection.locked) return false; return state.ui.rolePreview==="owner";}

function loadState(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(raw) return JSON.parse(raw);
  const demo = createDemoState();
  localStorage.setItem(STORAGE_KEY, JSON.stringify(demo));
  return demo;
}

function makeField(name, type, tabId, extras){
  return {id:uid("field"), name, type, tabId, required:Boolean(extras.required), unique:Boolean(extras.unique), showInList:extras.showInList!==false, min:extras.min ?? "", max:extras.max ?? "", options:extras.options || []};
}

function makeItem(name, values, images){
  const stamp = now();
  return {id:uid("item"), name, description:"", values, images, createdAt:stamp, updatedAt:stamp};
}

function createDemoState(){
  const stampOverview = uid("tab");
  const stampCondition = uid("tab");
  const jumboOverview = uid("tab");
  const jumboMeta = uid("tab");
  const stampId = uid("collection");
  const jumboId = uid("collection");
  return {
    ui:{language:"da", activeCollectionId:stampId, activeSection:"items", activeView:"grid", rolePreview:"owner", search:"", activeItemId:null, activeItemTabId:null, modal:null},
    collections:[
      {
        id:stampId,
        name:"Frimaerker",
        description:"Klassiske frimaerker med land, aar, vaerdi, stand og albumplacering.",
        icon:"Stamp",
        defaultView:"grid",
        language:"da",
        locked:false,
        tabs:[{id:stampOverview,name:"Overblik",type:"detail"},{id:stampCondition,name:"Stand",type:"detail"}],
        fields:[
          makeField("Land","text",stampOverview,{required:true,showInList:true}),
          makeField("Aar","year",stampOverview,{required:true,min:1800,max:2099,showInList:true}),
          makeField("Katalogvaerdi","currency",stampOverview,{min:0,showInList:true}),
          makeField("Stand","select",stampCondition,{required:true,options:["Mint","Stemplet","Haengslet"],showInList:true}),
          makeField("Albumplacering","location",stampCondition,{showInList:true}),
          makeField("Noter","textarea",stampCondition,{})
        ],
        shares:[{id:uid("share"),user:"familie@example.com",role:"viewer",canManageCollections:false}],
        items:[
          makeItem("Groenland 1938 Luftpost",{Land:"Groenland",Aar:1938,Katalogvaerdi:480,Stand:"Mint",Albumplacering:"Album A / Side 12",Noter:"Sjaeldent saet i flot stand."},[{id:uid("image"),url:"https://images.unsplash.com/photo-1516541196182-6bdb0516ed27?auto=format&fit=crop&w=900&q=80",caption:"Eksempel paa frimaerke"}]),
          makeItem("Island 1944 Uafhaengighed",{Land:"Island",Aar:1944,Katalogvaerdi:320,Stand:"Stemplet",Albumplacering:"Album B / Side 3",Noter:""},[])
        ]
      },
      {
        id:jumboId,
        name:"Jumboboeger",
        description:"Samling af Jumboboeger med nummer, titel, stand og dubletter.",
        icon:"Book",
        defaultView:"table",
        language:"da",
        locked:true,
        tabs:[{id:jumboOverview,name:"Bogdata",type:"detail"},{id:jumboMeta,name:"Ekstra",type:"detail"}],
        fields:[
          makeField("Nummer","number",jumboOverview,{required:true,unique:true,min:1,showInList:true}),
          makeField("Titel","text",jumboOverview,{required:true,showInList:true}),
          makeField("Aar","year",jumboOverview,{min:1948,max:2099,showInList:true}),
          makeField("Stand","select",jumboMeta,{required:true,options:["Slidt","Fin","Meget fin"],showInList:true}),
          makeField("Dublet","boolean",jumboMeta,{showInList:true}),
          makeField("Tags","tags",jumboMeta,{})
        ],
        shares:[{id:uid("share"),user:"ven@example.com",role:"editor",canManageCollections:false}],
        items:[makeItem("Jumbobog 214",{Nummer:214,Titel:"Jagten paa den forsvundne skat",Aar:2001,Stand:"Meget fin",Dublet:false,Tags:["Andeby","Eventyr"]},[{id:uid("image"),url:"https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=900&q=80",caption:"Bogforside"}])]
      }
    ]
  };
}

function currentView(collection){return state.ui.activeView || collection.defaultView || "grid";}
function tabName(collection, tabId){return collection.tabs.find((tab)=>tab.id===tabId)?.name || text("overview");}

function render(){
  const collection = activeCollection();
  document.title = text("appTitle");
  document.getElementById("app").innerHTML = `
    <div class="app-shell">
      <section class="hero">
        <div class="hero-card">
          <div class="pill accent">${text("language")}: ${state.ui.language==="da" ? text("danish") : text("english")}</div>
          <h1>${text("appTitle")}</h1>
          <p class="subtle">${text("appSubtitle")}</p>
          <div class="hero-actions">
            <button class="primary-btn" data-action="new-collection">${text("newCollection")}</button>
            <button class="secondary-btn" data-action="toggle-language">${text("language")}</button>
            <button class="ghost-btn" data-action="reset-demo">${text("resetDemo")}</button>
          </div>
        </div>
        <div class="hero-card">
          <h2>${text("overview")}</h2>
          ${collection ? renderStats(collection) : `<div class="muted-box">${text("noCollections")}</div>`}
        </div>
      </section>
      <div class="layout">
        <aside class="panel">${renderSidebar()}</aside>
        <main class="panel">${collection ? renderWorkspace(collection) : `<div class="empty-state">${text("noCollections")}</div>`}</main>
      </div>
      <div class="footer-note">${text("helper")}</div>
    </div>
    ${renderModal()}
  `;
  bindEvents();
}

function renderStats(collection){
  const maxImages = collection.items.reduce((max,item)=>Math.max(max,item.images.length),0);
  return `
    <div class="summary-grid">
      <div class="detail-card"><strong>${collection.items.length}</strong><div class="subtle">${text("items")}</div></div>
      <div class="detail-card"><strong>${collection.fields.length}</strong><div class="subtle">${text("fields")}</div></div>
      <div class="detail-card"><strong>${collection.tabs.length}</strong><div class="subtle">Tabs</div></div>
      <div class="detail-card"><strong>${maxImages}</strong><div class="subtle">${text("imageCount")}</div></div>
    </div>
  `;
}

function renderSidebar(){
  return `
    <div class="section-head">
      <h2>${text("collections")}</h2>
      <button class="ghost-btn" data-action="new-collection">+</button>
    </div>
    <div class="collections-list">
      ${state.collections.map((collection)=>`
        <article class="collection-card ${collection.id===state.ui.activeCollectionId ? "active" : ""}">
          <div class="section-head">
            <div>
              <div class="badge">${escapeHtml(collection.icon || "Collection")}</div>
              <h3>${escapeHtml(collection.name)}</h3>
            </div>
            <span class="pill ${collection.locked ? "warn" : "accent"}">${collection.locked ? text("locked") : text("unlocked")}</span>
          </div>
          <p class="subtle">${escapeHtml(collection.description || "")}</p>
          <div class="stats-row">
            <span class="pill">${collection.items.length} ${text("items").toLowerCase()}</span>
            <span class="pill">${collection.fields.length} ${text("fields").toLowerCase()}</span>
          </div>
          <div class="row-actions">
            <button class="secondary-btn" data-action="select-collection" data-id="${collection.id}">${text("selectCollection")}</button>
            <button class="ghost-btn" data-action="duplicate-collection" data-id="${collection.id}">${text("duplicate")}</button>
          </div>
        </article>
      `).join("")}
    </div>
  `;
}

function renderWorkspace(collection){
  return `
    <div class="toolbar">
      <div>
        <div class="pill-row">
          <span class="pill accent">${escapeHtml(collection.icon)}</span>
          <span class="pill">${escapeHtml(collection.name)}</span>
          <span class="pill">${text("rolePreview")}: ${text(state.ui.rolePreview)}</span>
          <span class="pill ${collection.locked ? "warn" : "accent"}">${collection.locked ? text("locked") : text("unlocked")}</span>
        </div>
        <p class="subtle">${escapeHtml(collection.description || "")}</p>
      </div>
      <div class="toolbar-actions">
        <button class="primary-btn" data-action="new-item" ${canEditItems(collection) ? "" : "disabled"}>${text("addItem")}</button>
        <button class="secondary-btn" data-action="edit-collection">${text("edit")}</button>
      </div>
    </div>
    <div class="toolbar">
      <div class="toolbar-filters">
        <input class="input" type="search" value="${escapeHtml(state.ui.search)}" placeholder="${text("search")}" data-input="search">
        <select class="select" data-input="view">
          ${["grid","list","table"].map((view)=>`<option value="${view}" ${currentView(collection)===view ? "selected" : ""}>${text(view)}</option>`).join("")}
        </select>
        <select class="select" data-input="role">
          ${ROLES.map((role)=>`<option value="${role}" ${state.ui.rolePreview===role ? "selected" : ""}>${text(role)}</option>`).join("")}
        </select>
      </div>
      <div class="toolbar-actions">
        <button class="secondary-btn" data-action="toggle-lock">${collection.locked ? text("unlockCollection") : text("lockCollection")}</button>
      </div>
    </div>
    <div class="main-tabs">
      ${["items","fields","sharing","settings"].map((section)=>`<button class="${state.ui.activeSection===section ? "active" : ""}" data-action="set-section" data-section="${section}">${text(section)}</button>`).join("")}
    </div>
    ${collection.locked && !canEditItems(collection) ? `<div class="muted-box">${text("lockedHint")}</div>` : ""}
    ${renderSection(collection)}
  `;
}

function renderSection(collection){
  if(state.ui.activeSection==="fields") return renderFieldsSection(collection);
  if(state.ui.activeSection==="sharing") return renderSharingSection(collection);
  if(state.ui.activeSection==="settings") return renderSettingsSection(collection);
  return renderItemsSection(collection);
}

function filteredItems(collection){
  const query = state.ui.search.trim().toLowerCase();
  if(!query) return collection.items;
  return collection.items.filter((item)=>{
    const haystack = [item.name,item.description,...Object.values(item.values).map((value)=>Array.isArray(value)?value.join(" "):String(value ?? ""))].join(" ").toLowerCase();
    return haystack.includes(query);
  });
}

function renderItemsSection(collection){
  const items = filteredItems(collection);
  const selected = activeItem(collection);
  return `
    ${selected ? renderItemDetail(collection, selected) : ""}
    ${!items.length ? `<div class="empty-state">${text("noItems")}</div>` : renderItemsView(collection, items)}
  `;
}

function renderItemsView(collection, items){
  const fields = collection.fields.filter((field)=>field.showInList).slice(0,5);
  if(currentView(collection)==="table"){
    return `
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>${text("name")}</th>
              ${fields.map((field)=>`<th>${escapeHtml(field.name)}</th>`).join("")}
              <th>${text("imageCount")}</th>
              <th>${text("edit")}</th>
            </tr>
          </thead>
          <tbody>
            ${items.map((item)=>`
              <tr>
                <td><button class="ghost-btn" data-action="toggle-item" data-id="${item.id}">${escapeHtml(item.name)}</button></td>
                ${fields.map((field)=>`<td>${escapeHtml(formatValue(item.values[field.name], field.type))}</td>`).join("")}
                <td>${item.images.length}</td>
                <td><button class="secondary-btn" data-action="edit-item" data-id="${item.id}" ${canEditItems(collection) ? "" : "disabled"}>${text("edit")}</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
    `;
  }
  const wrapperClass = currentView(collection)==="list" ? "item-list" : "item-grid";
  return `<div class="${wrapperClass}">${items.map((item)=>renderItemCard(collection, item)).join("")}</div>`;
}

function renderItemCard(collection, item){
  const preview = collection.fields.filter((field)=>field.showInList).slice(0,3);
  return `
    <article class="item-card">
      ${item.images[0] ? `<img src="${escapeHtml(item.images[0].url)}" alt="${escapeHtml(item.name)}">` : ""}
      <div class="section-head">
        <div>
          <h3>${escapeHtml(item.name)}</h3>
          <div class="meta-row"><span class="pill">${text("updated")}: ${formatDate(item.updatedAt)}</span></div>
        </div>
        <button class="secondary-btn" data-action="toggle-item" data-id="${item.id}">${text("detail")}</button>
      </div>
      <div class="detail-grid">
        ${preview.map((field)=>`<div class="detail-card"><div class="subtle">${escapeHtml(field.name)}</div><strong>${escapeHtml(formatValue(item.values[field.name], field.type))}</strong></div>`).join("")}
      </div>
      <div class="row-actions">
        <button class="secondary-btn" data-action="edit-item" data-id="${item.id}" ${canEditItems(collection) ? "" : "disabled"}>${text("edit")}</button>
        <button class="danger-btn" data-action="delete-item" data-id="${item.id}" ${canEditItems(collection) ? "" : "disabled"}>${text("delete")}</button>
      </div>
    </article>
  `;
}

function renderItemDetail(collection, item){
  const tabs = collection.tabs.length ? collection.tabs : [{id:"default",name:text("overview"),type:"detail"}];
  const currentTabId = state.ui.activeItemTabId && tabs.some((tab)=>tab.id===state.ui.activeItemTabId) ? state.ui.activeItemTabId : tabs[0].id;
  const tabFields = collection.fields.filter((field)=>field.tabId===currentTabId);
  return `
    <section class="schema-card">
      <div class="section-head">
        <div><h2>${escapeHtml(item.name)}</h2><p class="subtle">${text("itemDetails")}</p></div>
        <button class="ghost-btn" data-action="close-item">${text("close")}</button>
      </div>
      <div class="item-tabs">${tabs.map((tab)=>`<button class="${tab.id===currentTabId ? "active" : ""}" data-action="set-item-tab" data-id="${tab.id}">${escapeHtml(tab.name)}</button>`).join("")}</div>
      <div class="detail-grid">
        ${tabFields.map((field)=>`<div class="detail-card"><div class="subtle">${escapeHtml(field.name)}</div><strong>${escapeHtml(formatValue(item.values[field.name], field.type))}</strong></div>`).join("")}
        <div class="detail-card"><div class="subtle">${text("created")}</div><strong>${formatDate(item.createdAt)}</strong></div>
        <div class="detail-card"><div class="subtle">${text("updated")}</div><strong>${formatDate(item.updatedAt)}</strong></div>
      </div>
      <div class="section-head" style="margin-top:1rem;"><h3>${text("imageCount")}</h3></div>
      <div class="gallery">${item.images.length ? item.images.map((image)=>`<img class="gallery-image" src="${escapeHtml(image.url)}" alt="${escapeHtml(image.caption || item.name)}">`).join("") : `<div class="muted-box">${text("noImages")}</div>`}</div>
    </section>
  `;
}

function renderFieldsSection(collection){
  return `
    <section class="schema-card">
      <div class="section-head">
        <div><h2>${text("fields")}</h2><p class="subtle">${text("schemaHint")}</p></div>
        <div class="top-actions">
          <button class="secondary-btn" data-action="new-field" ${canEditSchema(collection) ? "" : "disabled"}>${text("addField")}</button>
          <button class="secondary-btn" data-action="new-tab" ${canEditSchema(collection) ? "" : "disabled"}>${text("addTab")}</button>
        </div>
      </div>
      <div class="tabs-list">
        ${collection.tabs.map((tab)=>`
          <div class="tab-row">
            <div>
              <strong>${escapeHtml(tab.name)}</strong>
              <div class="field-meta"><span class="pill">${text(TAB_TYPES.find((item)=>item[0]===tab.type)?.[1] || "detailTab")}</span></div>
            </div>
            <div class="row-actions">
              <button class="secondary-btn" data-action="edit-tab" data-id="${tab.id}" ${canEditSchema(collection) ? "" : "disabled"}>${text("edit")}</button>
              <button class="danger-btn" data-action="delete-tab" data-id="${tab.id}" ${canEditSchema(collection) ? "" : "disabled"}>${text("delete")}</button>
            </div>
          </div>
        `).join("")}
      </div>
      <div class="field-list" style="margin-top:1rem;">
        ${collection.fields.length ? collection.fields.map((field)=>`
          <div class="field-row">
            <div>
              <strong>${escapeHtml(field.name)}</strong>
              <div class="field-meta">
                <span class="pill">${escapeHtml(FIELD_TYPES.find((item)=>item[0]===field.type)?.[1] || field.type)}</span>
                <span class="pill">${escapeHtml(tabName(collection, field.tabId))}</span>
                ${field.required ? `<span class="pill accent">${text("required")}</span>` : ""}
                ${field.unique ? `<span class="pill">${text("unique")}</span>` : ""}
              </div>
            </div>
            <div class="row-actions">
              <button class="secondary-btn" data-action="edit-field" data-id="${field.id}" ${canEditSchema(collection) ? "" : "disabled"}>${text("edit")}</button>
              <button class="danger-btn" data-action="delete-field" data-id="${field.id}" ${canEditSchema(collection) ? "" : "disabled"}>${text("delete")}</button>
            </div>
          </div>
        `).join("") : `<div class="empty-state">${text("noFields")}</div>`}
      </div>
    </section>
  `;
}

function renderSharingSection(collection){
  return `
    <section class="share-card">
      <div class="section-head">
        <div><h2>${text("sharing")}</h2><p class="subtle">${text("sharingHint")}</p></div>
        <button class="secondary-btn" data-action="new-share" ${canManageCollection(collection) ? "" : "disabled"}>${text("addAccess")}</button>
      </div>
      <div class="share-list">
        ${collection.shares.length ? collection.shares.map((share)=>`
          <div class="share-row">
            <div>
              <strong>${escapeHtml(share.user)}</strong>
              <div class="field-meta">
                <span class="pill accent">${text(share.role)}</span>
                ${share.canManageCollections ? `<span class="pill">${text("canManageCollections")}</span>` : ""}
              </div>
            </div>
            <div class="row-actions">
              <button class="secondary-btn" data-action="edit-share" data-id="${share.id}" ${canManageCollection(collection) ? "" : "disabled"}>${text("edit")}</button>
              <button class="danger-btn" data-action="delete-share" data-id="${share.id}" ${canManageCollection(collection) ? "" : "disabled"}>${text("delete")}</button>
            </div>
          </div>
        `).join("") : `<div class="empty-state">${text("noShares")}</div>`}
      </div>
    </section>
  `;
}

function renderSettingsSection(collection){
  return `
    <section class="schema-card">
      <div class="section-head">
        <div><h2>${text("settings")}</h2><p class="subtle">${text("settingsHint")}</p></div>
      </div>
      <div class="detail-grid">
        <div class="detail-card"><div class="subtle">${text("name")}</div><strong>${escapeHtml(collection.name)}</strong></div>
        <div class="detail-card"><div class="subtle">${text("defaultView")}</div><strong>${text(collection.defaultView)}</strong></div>
        <div class="detail-card"><div class="subtle">${text("language")}</div><strong>${collection.language==="da" ? text("danish") : text("english")}</strong></div>
        <div class="detail-card"><div class="subtle">${text("locked")}</div><strong>${collection.locked ? text("locked") : text("unlocked")}</strong></div>
      </div>
      <div class="row-actions" style="margin-top:1rem;">
        <button class="secondary-btn" data-action="edit-collection">${text("edit")}</button>
        <button class="danger-btn" data-action="delete-collection" ${canManageCollection(collection) ? "" : "disabled"}>${text("delete")}</button>
      </div>
    </section>
  `;
}

function renderModal(){
  const modal = state.ui.modal;
  if(!modal) return "";
  if(modal.type==="collection") return wrapModal(modal.id ? text("editCollection") : text("createCollection"), renderCollectionForm(modal.id));
  if(modal.type==="item") return wrapModal(modal.id ? text("editItem") : text("createItem"), renderItemForm(modal.id));
  if(modal.type==="field") return wrapModal(modal.id ? text("editField") : text("addField"), renderFieldForm(modal.id));
  if(modal.type==="tab") return wrapModal(modal.id ? text("editTab") : text("addTab"), renderTabForm(modal.id));
  if(modal.type==="share") return wrapModal(modal.id ? text("editAccess") : text("addAccess"), renderShareForm(modal.id));
  return "";
}

function wrapModal(title, body){
  return `<div class="modal-backdrop"><div class="modal-card"><div class="section-head"><h2>${title}</h2><button class="ghost-btn" data-action="close-modal">${text("close")}</button></div>${body}</div></div>`;
}

function renderCollectionForm(id){
  const collection = id ? activeCollection() : null;
  return `
    <form data-form="collection" class="form-grid">
      <div class="field-block"><label>${text("name")}</label><input class="input" name="name" value="${escapeHtml(collection?.name || "")}" required></div>
      <div class="field-block"><label>${text("icon")}</label><input class="input" name="icon" value="${escapeHtml(collection?.icon || "")}"></div>
      <div class="field-block full"><label>${text("description")}</label><textarea class="textarea" name="description">${escapeHtml(collection?.description || "")}</textarea></div>
      <div class="field-block"><label>${text("defaultView")}</label><select class="select" name="defaultView">${["grid","list","table"].map((view)=>`<option value="${view}" ${(collection?.defaultView || "grid")===view ? "selected" : ""}>${text(view)}</option>`).join("")}</select></div>
      <div class="field-block"><label>${text("language")}</label><select class="select" name="language"><option value="da" ${(collection?.language || state.ui.language)==="da" ? "selected" : ""}>${text("danish")}</option><option value="en" ${(collection?.language || state.ui.language)==="en" ? "selected" : ""}>${text("english")}</option></select></div>
      <div class="field-block"><label><input type="checkbox" name="locked" ${collection?.locked ? "checked" : ""}> ${text("lockCollection")}</label></div>
      <div class="modal-actions full"><button class="primary-btn" type="submit">${text("save")}</button><button class="secondary-btn" type="button" data-action="close-modal">${text("cancel")}</button></div>
    </form>
  `;
}

function renderItemForm(id){
  const collection = activeCollection();
  const item = id ? collection.items.find((entry)=>entry.id===id) : null;
  return `
    <form data-form="item" class="form-grid">
      <div class="field-block"><label>${text("name")}</label><input class="input" name="name" value="${escapeHtml(item?.name || "")}" required></div>
      <div class="field-block full"><label>${text("description")}</label><textarea class="textarea" name="description">${escapeHtml(item?.description || "")}</textarea></div>
      ${collection.fields.map((field)=>renderFieldInput(field, item?.values?.[field.name])).join("")}
      <div class="field-block full">
        <div class="section-head"><label>${text("imageCount")}</label><button type="button" class="ghost-btn" data-action="add-image-row">${text("addImage")}</button></div>
        <div id="image-list" class="image-list">${(item?.images.length ? item.images : [{id:uid("image"),url:"",caption:""}]).map(renderImageRow).join("")}</div>
      </div>
      <div class="modal-actions full"><button class="primary-btn" type="submit">${text("save")}</button><button class="secondary-btn" type="button" data-action="close-modal">${text("cancel")}</button></div>
    </form>
  `;
}

function renderFieldInput(field, value){
  const name = `field_${field.id}`;
  if(field.type==="textarea"){
    return `<div class="field-block full"><label>${escapeHtml(field.name)}${field.required ? " *" : ""}</label><textarea class="textarea" name="${name}">${escapeHtml(value ?? "")}</textarea></div>`;
  }
  if(field.type==="boolean"){
    return `<div class="field-block"><label>${escapeHtml(field.name)}${field.required ? " *" : ""}</label><select class="select" name="${name}"><option value="">-</option><option value="true" ${value===true ? "selected" : ""}>Yes</option><option value="false" ${value===false ? "selected" : ""}>No</option></select></div>`;
  }
  if(field.type==="select"){
    return `<div class="field-block"><label>${escapeHtml(field.name)}${field.required ? " *" : ""}</label><select class="select" name="${name}"><option value="">-</option>${field.options.map((option)=>`<option value="${escapeHtml(option)}" ${value===option ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select></div>`;
  }
  if(field.type==="multiselect"){
    const selected = Array.isArray(value) ? value : [];
    return `<div class="field-block"><label>${escapeHtml(field.name)}${field.required ? " *" : ""}</label><select class="select" name="${name}" multiple>${field.options.map((option)=>`<option value="${escapeHtml(option)}" ${selected.includes(option) ? "selected" : ""}>${escapeHtml(option)}</option>`).join("")}</select></div>`;
  }
  const inputType = field.type==="date" ? "date" : field.type==="url" ? "url" : "text";
  const rawValue = Array.isArray(value) ? value.join(", ") : value ?? "";
  return `<div class="field-block"><label>${escapeHtml(field.name)}${field.required ? " *" : ""}</label><input class="input" type="${inputType}" name="${name}" value="${escapeHtml(rawValue)}"></div>`;
}

function renderImageRow(image){
  return `<div class="image-row" data-image-id="${image.id}"><div class="form-grid"><div class="field-block"><label>${text("imageUrl")}</label><input class="input" name="imageUrl" value="${escapeHtml(image.url)}"></div><div class="field-block"><label>${text("imageCaption")}</label><input class="input" name="imageCaption" value="${escapeHtml(image.caption)}"></div></div><button type="button" class="danger-btn" data-action="remove-image-row">${text("delete")}</button></div>`;
}

function renderFieldForm(id){
  const collection = activeCollection();
  const field = id ? collection.fields.find((entry)=>entry.id===id) : null;
  return `
    <form data-form="field" class="form-grid">
      <div class="field-block"><label>${text("name")}</label><input class="input" name="name" value="${escapeHtml(field?.name || "")}" required></div>
      <div class="field-block"><label>${text("fieldType")}</label><select class="select" name="type">${FIELD_TYPES.map(([value,label])=>`<option value="${value}" ${(field?.type || "text")===value ? "selected" : ""}>${label}</option>`).join("")}</select></div>
      <div class="field-block"><label>${text("tab")}</label><select class="select" name="tabId">${collection.tabs.map((tab)=>`<option value="${tab.id}" ${(field?.tabId || collection.tabs[0]?.id)===tab.id ? "selected" : ""}>${escapeHtml(tab.name)}</option>`).join("")}</select></div>
      <div class="field-block"><label>${text("options")}</label><input class="input" name="options" value="${escapeHtml(field?.options?.join(", ") || "")}"></div>
      <div class="field-block"><label>${text("min")}</label><input class="input" name="min" value="${escapeHtml(field?.min ?? "")}"></div>
      <div class="field-block"><label>${text("max")}</label><input class="input" name="max" value="${escapeHtml(field?.max ?? "")}"></div>
      <div class="field-block"><label><input type="checkbox" name="required" ${field?.required ? "checked" : ""}> ${text("required")}</label></div>
      <div class="field-block"><label><input type="checkbox" name="unique" ${field?.unique ? "checked" : ""}> ${text("unique")}</label></div>
      <div class="field-block"><label><input type="checkbox" name="showInList" ${field?.showInList!==false ? "checked" : ""}> ${text("showInList")}</label></div>
      <div class="modal-actions full"><button class="primary-btn" type="submit">${text("save")}</button><button class="secondary-btn" type="button" data-action="close-modal">${text("cancel")}</button></div>
    </form>
  `;
}

function renderTabForm(id){
  const collection = activeCollection();
  const tab = id ? collection.tabs.find((entry)=>entry.id===id) : null;
  return `<form data-form="tab" class="form-grid single"><div class="field-block"><label>${text("tabName")}</label><input class="input" name="name" value="${escapeHtml(tab?.name || "")}" required></div><div class="field-block"><label>${text("tabType")}</label><select class="select" name="type">${TAB_TYPES.map(([value,labelKey])=>`<option value="${value}" ${(tab?.type || "detail")===value ? "selected" : ""}>${text(labelKey)}</option>`).join("")}</select></div><div class="modal-actions"><button class="primary-btn" type="submit">${text("save")}</button><button class="secondary-btn" type="button" data-action="close-modal">${text("cancel")}</button></div></form>`;
}

function renderShareForm(id){
  const collection = activeCollection();
  const share = id ? collection.shares.find((entry)=>entry.id===id) : null;
  return `<form data-form="share" class="form-grid"><div class="field-block"><label>${text("user")}</label><input class="input" name="user" value="${escapeHtml(share?.user || "")}" required></div><div class="field-block"><label>${text("rolePreview")}</label><select class="select" name="role">${ROLES.map((role)=>`<option value="${role}" ${(share?.role || "viewer")===role ? "selected" : ""}>${text(role)}</option>`).join("")}</select></div><div class="field-block"><label><input type="checkbox" name="canManageCollections" ${share?.canManageCollections ? "checked" : ""}> ${text("canManageCollections")}</label></div><div class="modal-actions full"><button class="primary-btn" type="submit">${text("save")}</button><button class="secondary-btn" type="button" data-action="close-modal">${text("cancel")}</button></div></form>`;
}

function bindEvents(){
  document.querySelectorAll("[data-action]").forEach((node)=>node.addEventListener("click", onAction));
  document.querySelectorAll("[data-input='search']").forEach((node)=>node.addEventListener("input",(event)=>setState((draft)=>{draft.ui.search=event.target.value;})));
  document.querySelectorAll("[data-input='view']").forEach((node)=>node.addEventListener("change",(event)=>setState((draft)=>{draft.ui.activeView=event.target.value;})));
  document.querySelectorAll("[data-input='role']").forEach((node)=>node.addEventListener("change",(event)=>setState((draft)=>{draft.ui.rolePreview=event.target.value;})));
  document.querySelectorAll("form[data-form]").forEach((node)=>node.addEventListener("submit", onSubmit));
}

function openModal(type, id=null){setState((draft)=>{draft.ui.modal={type,id};});}
function closeModal(){setState((draft)=>{draft.ui.modal=null;});}

function onAction(event){
  const action = event.currentTarget.dataset.action;
  const id = event.currentTarget.dataset.id;
  const section = event.currentTarget.dataset.section;
  const collection = activeCollection();

  if(action==="toggle-language") return setState((draft)=>{draft.ui.language=draft.ui.language==="da" ? "en" : "da";});
  if(action==="reset-demo"){if(confirm(text("resetConfirm"))){state=createDemoState(); saveState(); render();} return;}
  if(action==="new-collection") return openModal("collection");
  if(action==="edit-collection") return openModal("collection", collection.id);
  if(action==="delete-collection"){if(!confirm(text("deleteConfirm"))) return; return setState((draft)=>{if(draft.collections.length===1) return; draft.collections=draft.collections.filter((item)=>item.id!==collection.id); draft.ui.activeCollectionId=draft.collections[0]?.id || null; draft.ui.activeItemId=null;});}
  if(action==="select-collection") return setState((draft)=>{draft.ui.activeCollectionId=id; draft.ui.activeItemId=null; draft.ui.activeItemTabId=null;});
  if(action==="duplicate-collection") return setState((draft)=>{const source=draft.collections.find((item)=>item.id===id); const copy=clone(source); copy.id=uid("collection"); copy.name=`${source.name} ${text("duplicateSuffix")}`; const tabMap={}; copy.tabs=copy.tabs.map((tab)=>{const newId=uid("tab"); tabMap[tab.id]=newId; return {...tab,id:newId};}); copy.fields=copy.fields.map((field)=>({...field,id:uid("field"),tabId:tabMap[field.tabId] || copy.tabs[0]?.id})); copy.items=copy.items.map((item)=>({...item,id:uid("item"),images:item.images.map((image)=>({...image,id:uid("image")}))})); copy.shares=copy.shares.map((share)=>({...share,id:uid("share")})); draft.collections.push(copy); draft.ui.activeCollectionId=copy.id;});
  if(action==="toggle-lock") return setState(()=>{activeCollection().locked=!activeCollection().locked;});
  if(action==="set-section") return setState((draft)=>{draft.ui.activeSection=section;});
  if(action==="new-item") return openModal("item");
  if(action==="edit-item") return openModal("item", id);
  if(action==="delete-item"){if(!confirm(text("deleteConfirm"))) return; return setState((draft)=>{activeCollection().items=activeCollection().items.filter((item)=>item.id!==id); if(draft.ui.activeItemId===id) draft.ui.activeItemId=null;});}
  if(action==="toggle-item") return setState((draft)=>{draft.ui.activeItemId=draft.ui.activeItemId===id ? null : id; draft.ui.activeItemTabId=activeCollection().tabs[0]?.id || null;});
  if(action==="close-item") return setState((draft)=>{draft.ui.activeItemId=null; draft.ui.activeItemTabId=null;});
  if(action==="set-item-tab") return setState((draft)=>{draft.ui.activeItemTabId=id;});
  if(action==="new-field") return openModal("field");
  if(action==="edit-field") return openModal("field", id);
  if(action==="delete-field"){if(!confirm(text("deleteConfirm"))) return; return setState(()=>{const current=activeCollection(); const field=current.fields.find((item)=>item.id===id); current.fields=current.fields.filter((item)=>item.id!==id); current.items.forEach((item)=>delete item.values[field.name]);});}
  if(action==="new-tab") return openModal("tab");
  if(action==="edit-tab") return openModal("tab", id);
  if(action==="delete-tab"){if(!confirm(text("deleteConfirm"))) return; return setState(()=>{const current=activeCollection(); if(current.tabs.length===1) return; current.tabs=current.tabs.filter((item)=>item.id!==id); const fallback=current.tabs[0].id; current.fields.forEach((field)=>{if(field.tabId===id) field.tabId=fallback;});});}
  if(action==="new-share") return openModal("share");
  if(action==="edit-share") return openModal("share", id);
  if(action==="delete-share"){if(!confirm(text("deleteConfirm"))) return; return setState(()=>{activeCollection().shares=activeCollection().shares.filter((item)=>item.id!==id);});}
  if(action==="add-image-row"){
    const list = document.getElementById("image-list");
    list.insertAdjacentHTML("beforeend", renderImageRow({id:uid("image"),url:"",caption:""}));
    const button = list.lastElementChild?.querySelector("[data-action='remove-image-row']");
    if(button) button.addEventListener("click", onAction);
    return;
  }
  if(action==="remove-image-row"){event.currentTarget.closest(".image-row")?.remove(); return;}
  if(action==="close-modal") return closeModal();
}

function onSubmit(event){
  event.preventDefault();
  const form = event.currentTarget;
  const type = form.dataset.form;
  if(type==="collection") return saveCollection(form);
  if(type==="item") return saveItem(form);
  if(type==="field") return saveField(form);
  if(type==="tab") return saveTab(form);
  if(type==="share") return saveShare(form);
}

function readFieldValue(field, form){
  const name = `field_${field.id}`;
  const element = form.elements[name];
  if(!element) return "";
  if(field.type==="multiselect") return Array.from(element.selectedOptions).map((option)=>option.value);
  const raw = element.value;
  if(["number","year","decimal","currency"].includes(field.type)) return raw==="" ? "" : Number(raw);
  if(field.type==="boolean") return raw==="" ? null : raw==="true";
  if(field.type==="tags") return raw.split(",").map((item)=>item.trim()).filter(Boolean);
  return raw.trim();
}

function validateItemValues(collection, values, editingId){
  for(const field of collection.fields){
    const value = values[field.name];
    const empty = value==="" || value===null || value===undefined || (Array.isArray(value) && value.length===0);
    if(field.required && empty){alert(text("invalidRequired")); return false;}
    if(["number","year","decimal","currency"].includes(field.type) && value!=="" && Number.isNaN(value)){alert(text("invalidNumber")); return false;}
    if(value!=="" && value!==null && !Array.isArray(value)){
      if(field.min!=="" && Number(value) < Number(field.min)){alert(text("invalidRange")); return false;}
      if(field.max!=="" && Number(value) > Number(field.max)){alert(text("invalidRange")); return false;}
    }
    if(field.unique && !empty){
      const duplicate = collection.items.some((item)=>item.id!==editingId && JSON.stringify(item.values[field.name])===JSON.stringify(value));
      if(duplicate){alert(text("invalidUnique")); return false;}
    }
  }
  return true;
}

function saveCollection(form){
  const modal = state.ui.modal;
  const name = form.name.value.trim();
  if(!name) return;
  setState((draft)=>{
    if(modal.id){
      const collection = activeCollection();
      collection.name = name;
      collection.icon = form.icon.value.trim() || "Collection";
      collection.description = form.description.value.trim();
      collection.defaultView = form.defaultView.value;
      collection.language = form.language.value;
      collection.locked = form.locked.checked;
    } else {
      const tabId = uid("tab");
      const collection = {id:uid("collection"),name,icon:form.icon.value.trim() || "Collection",description:form.description.value.trim(),defaultView:form.defaultView.value,language:form.language.value,locked:form.locked.checked,tabs:[{id:tabId,name:form.language.value==="da" ? "Overblik" : "Overview",type:"detail"}],fields:[],shares:[],items:[]};
      draft.collections.push(collection);
      draft.ui.activeCollectionId = collection.id;
      draft.ui.activeSection = "items";
    }
    draft.ui.modal = null;
  });
}

function saveItem(form){
  const collection = activeCollection();
  const modal = state.ui.modal;
  const name = form.name.value.trim();
  if(!name) return;
  const values = {};
  collection.fields.forEach((field)=>{values[field.name]=readFieldValue(field, form);});
  if(!validateItemValues(collection, values, modal.id)) return;
  const images = Array.from(form.querySelectorAll(".image-row")).map((row)=>({id:row.dataset.imageId || uid("image"),url:row.querySelector("[name='imageUrl']").value.trim(),caption:row.querySelector("[name='imageCaption']").value.trim()})).filter((image)=>image.url);
  setState((draft)=>{
    const current = activeCollection();
    if(modal.id){
      const item = current.items.find((entry)=>entry.id===modal.id);
      item.name = name;
      item.description = form.description.value.trim();
      item.values = values;
      item.images = images;
      item.updatedAt = now();
    } else {
      current.items.unshift({id:uid("item"),name,description:form.description.value.trim(),values,images,createdAt:now(),updatedAt:now()});
    }
    draft.ui.modal = null;
  });
}

function saveField(form){
  const current = activeCollection();
  const modal = state.ui.modal;
  const payload = {id:modal.id || uid("field"),name:form.name.value.trim(),type:form.type.value,tabId:form.tabId.value,required:form.required.checked,unique:form.unique.checked,showInList:form.showInList.checked,min:form.min.value.trim(),max:form.max.value.trim(),options:form.options.value.split(",").map((item)=>item.trim()).filter(Boolean)};
  if(!payload.name) return;
  setState((draft)=>{
    if(modal.id){
      const index = current.fields.findIndex((item)=>item.id===modal.id);
      const oldField = current.fields[index];
      current.fields[index] = payload;
      current.items.forEach((item)=>{item.values[payload.name]=item.values[oldField.name]; if(payload.name!==oldField.name) delete item.values[oldField.name];});
    } else {
      current.fields.push(payload);
      current.items.forEach((item)=>{item.values[payload.name]=payload.type==="multiselect" || payload.type==="tags" ? [] : "";});
    }
    draft.ui.modal = null;
  });
}

function saveTab(form){
  const current = activeCollection();
  const modal = state.ui.modal;
  const name = form.name.value.trim();
  if(!name) return;
  setState((draft)=>{
    if(modal.id){
      const tab = current.tabs.find((item)=>item.id===modal.id);
      tab.name = name;
      tab.type = form.type.value;
    } else {
      current.tabs.push({id:uid("tab"),name,type:form.type.value});
    }
    draft.ui.modal = null;
  });
}

function saveShare(form){
  const current = activeCollection();
  const modal = state.ui.modal;
  const payload = {id:modal.id || uid("share"),user:form.user.value.trim(),role:form.role.value,canManageCollections:form.canManageCollections.checked};
  if(!payload.user) return;
  setState((draft)=>{
    if(modal.id){
      const index = current.shares.findIndex((item)=>item.id===modal.id);
      current.shares[index] = payload;
    } else {
      current.shares.push(payload);
    }
    draft.ui.modal = null;
  });
}

render();
