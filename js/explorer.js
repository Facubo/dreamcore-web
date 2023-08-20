var userAgent = navigator.userAgent.toLowerCase();
var isSidebarVisible = window.innerWidth < window.screen.availWidth;
var sidebar = null;
console.log("User Agent:", userAgent);

var styles = [
    "css/opera-gx.css",
    "css/edge.css",
    "css/responsive.css"
];

function loadStyle(file) {
    var styleLink = document.getElementById("styleLink");
    styleLink.disabled = true;
    styleLink.setAttribute("href", file);
    styleLink.removeAttribute("disabled");
}

if (userAgent.includes('opr') && isSidebarVisible) {
    sidebar = 'opr';
} else if (userAgent.includes('edg') && isSidebarVisible) {
    sidebar = 'edg';
}

switch (sidebar) {
    case 'opr':
        console.log("Detectado sidebar de Opera GX");
        loadStyle(styles[0]);
        break;
    case 'edg':
        console.log("Detectado sidebar de Microsoft Edge");
        loadStyle(styles[1]);
        break;
    default:
        console.log("Sidebar no detectado");
        loadStyle(styles[2]);
        break;
}