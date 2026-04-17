# Reto de Automatización QA – FrontEnd

## Descripción

Este proyecto contiene casos de pruebas automatizados para la aplicación web Sauce Demo
(https://www.saucedemo.com/) utilizando Playwright con Cucumber,
utilizando el patrón de diseño Page Object Model.

## Tecnologías usadas
- node.js  --> recomendable version 20
- Playwright
- Cucumber (BDD)
- JavaScript
- Patrón de Diseño: Page Object Model

## Configuración - Despues de Clonar el proyecto
1. Instalar Node.js                  -->  descargar y instalar  
En el powershell del IDE colocar los comandos  
2. npm init -y                       -->  inicializa un proyecto Node.js creando automáticamente el package.json
3. npm init playwright@latest        --> instala Playwright
4. npm install -D @cucumber/cucumber --> instala cucumber
5. npm install -D ts-node            --> instala ts node
6. Eliminar archivo playwright.config.ts

## Ejecución de todos los escenarios
- Desde la consola de powershell o bash del IDE Intellij usar el comando: **npx cucumber-js --tags "@saucedemo"** o **npx cucumber-js**

## Estructura
✔ Features  
✔ step-definitions  
✔ pages  
✔ hooks  
✔ cucumber.js  
✔ playwright.config.js


## Casos cubiertos
  ✔ Login exitoso con credenciales válidas  
  ✔ Login fallido con credenciales de Usuario bloqueado  
  ✔ Agregar 1 producto al carrito  
  ✔ Ver productos agregados en el carrito de compras  
  ✔ Validacion de compra hasta la pantalla Confirmacion

**NOTA:**  
✔ Se trabajo con diferentes localizadores estables  
✔ Se hizo uso de asserts  
✔ Se hizo manejo de scenario y scenario outline  




