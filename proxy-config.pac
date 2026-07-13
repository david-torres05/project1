// PROYECTO DE RED: OPTIMIZACIÓN DE ENRUTAMIENTO Y LIMPIEZA DE DATOS
function FindProxyForURL(url, host) {
    // 1. Limpieza de basura: Bloquear servidores de anuncios y analíticas en segundo plano
    if (shExpMatch(host, "*.appsflyer.com") || 
        shExpMatch(host, "*.google-analytics.com") || 
        shExpMatch(host, "*.facebook.com") || 
        shExpMatch(host, "*.crashlytics.com")) {
        return "PROXY 127.0.0.1:80; DIRECT"; // Desvía la basura para que no sature tu ping
    }

    // 2. Enrutamiento directo de alto rendimiento para servidores de emparejamiento
    if (shExpMatch(host, "*.proleague.gg") || 
        shExpMatch(host, "23.26.4.70") || 
        shExpMatch(host, "*.garena.com")) {
        return "DIRECT"; // Fuerza al iPhone a usar la ruta más corta y directa sin intermediarios
    }

    // Por defecto, todo el resto del tráfico de internet navega normal
    return "DIRECT";
}