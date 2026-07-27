/**
 * ==========================================================
 * Smart Tourist Framework
 * File: ManagerRegistry.js
 * Version: 1.0.0
 * Description:
 * Registro central de Managers del Framework.
 * ==========================================================
 */

"use strict";

export class ManagerRegistry {

    #managers = new Map();

    /**
     * Registrar un Manager.
     */
    register(manager) {

        const name = manager.constructor.name;

        if (this.#managers.has(name)) {

            throw new Error(`Manager '${name}' is already registered.`);

        }

        this.#managers.set(name, manager);

    }

    /**
     * Obtener un Manager.
     */
    get(name) {

        return this.#managers.get(name);

    }

    /**
     * Verificar existencia.
     */
    has(name) {

        return this.#managers.has(name);

    }

    /**
     * Obtener todos.
     */
    getAll() {

        return [...this.#managers.values()];

    }

}