/**
 * ==========================================================
 * Smart Tourist Framework
 * File: constants.js
 * Version: 1.0.0
 * Description:
 * Define las constantes globales utilizadas por el Framework.
 *
 * Principios:
 * - Sin lógica de negocio.
 * - Solo valores constantes.
 * - Fuente única de verdad para configuraciones globales.
 * ==========================================================
 */

"use strict";

/**
 * Información del Framework
 */
export const FRAMEWORK = Object.freeze({
    NAME: "Smart Tourist Framework",
    SHORT_NAME: "STF",
    VERSION: "1.0.0",
    AUTHOR: "Smart Tourist Team",
    STATUS: "Development"
});

/**
 * Aplicación
 */
export const APP = Object.freeze({
    NAME: "Smart Tourist BQ",
    VERSION: "1.0.0"
});

/**
 * Idiomas soportados
 */
export const LANGUAGES = Object.freeze({
    DEFAULT: "es",
    AVAILABLE: [
        "es",
        "en"
    ]
});

/**
 * Modos de funcionamiento
 */
export const MODES = Object.freeze({
    TOURIST: "tourist",
    IMMERSION: "immersion"
});

/**
 * Tema
 */
export const THEMES = Object.freeze({
    LIGHT: "light",
    DARK: "dark",
    AUTO: "auto"
});

/**
 * Estado de conexión
 */
export const NETWORK = Object.freeze({
    ONLINE: "online",
    OFFLINE: "offline"
});

/**
 * Claves de almacenamiento local
 */
export const STORAGE_KEYS = Object.freeze({
    LANGUAGE: "stf.language",
    MODE: "stf.mode",
    THEME: "stf.theme",
    USER: "stf.user"
});

/**
 * Eventos globales del Framework
 */
export const EVENTS = Object.freeze({
    APP_START: "app:start",
    APP_READY: "app:ready",
    LANGUAGE_CHANGED: "language:changed",
    MODE_CHANGED: "mode:changed",
    THEME_CHANGED: "theme:changed"
});