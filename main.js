/* ************************************************************************** */
/*                                                                            */
/*                                                        :::      ::::::::   */
/*   main.js                                            :+:      :+:    :+:   */
/*                                                    +:+ +:+         +:+     */
/*   By: mcastrat <mcastrat@student.42belgium.be    +#+  +:+       +#+        */
/*                                                +#+#+#+#+#+   +#+           */
/*   Created: 2026/01/09 02:38:11 by mcastrat          #+#    #+#             */
/*   Updated: 2026/01/09 03:47:50 by mcastrat         ###   ########.fr       */
/*                                                                            */
/* ************************************************************************** */

import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

let scene, camera, renderer, saturn, controls;

function init(){
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x000000);

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        2000
    );
    camera.position.set(0, 5, 20);
    renderer = new THREE.WebGLRenderer({
        canvas: document.getElementById('saturnCanvas'),
        antialias: true,
        alpha: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    createSaturn();
    setupLighting();
    setupControls();
    createStarfield();
    window.addEventListener('resize', onWindowResize, false);
    animate();
    console.log('Saturne initialisée');
}

function createSaturn(){
    saturn = new THREE.Group();
    //planeteu
    const planetCanvas = document.createElement('canvas');
    planetCanvas.width = 1024;
    planetCanvas.height = 512;
    const ctx = planetCanvas.getContext('2d');
    
    const gradient = ctx.createLinearGradient(0, 0, 0, planetCanvas.height);
    gradient.addColorStop(0, '#f0e5c8');
    gradient.addColorStop(0.2, '#e0d5b8');
    gradient.addColorStop(0.4, '#d0c0a0');
    gradient.addColorStop(0.6, '#c0a580');
    gradient.addColorStop(0.8, '#a08560');
    gradient.addColorStop(1, '#886030');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, planetCanvas.width, planetCanvas.height);

    for(let i = 0; i < 300; i++){
        const y = Math.random() * planetCanvas.height;
        const opacity = 0.1 + Math.random() * 0.2;

        ctx.strokeStyle = `rgba(200, 170, 120, ${opacity})`;
        ctx.lineWidth = 0.5 + Math.random() * 1.5;
        ctx.beginPath();

        for(let x = 0; x < planetCanvas.width; x += 5){
            const offset = Math.sin(x * 0.01 + i * 0.1) * 10;
            ctx.lineTo(x, y + offset);
        }
        ctx.stroke();
    }
    const planetTexture = new THREE.CanvasTexture(planetCanvas);
    const planetMaterial = new THREE.MeshStandardMaterial({
        map: planetTexture,
        roughness: 0.8,
        metalness: 0.1
    });
    const planet = new THREE.Mesh(
        new THREE.SphereGeometry(5, 64, 64),
        planetMaterial
    );
    planet.castShadow = true;
    planet.receiveShadow = true;
    saturn.add(planet);
    //seigneur des anneaux
    const ringCanvas = document.createElement('canvas');
    ringCanvas.width = 1024;
    ringCanvas.height = 1024;
    const ringCtx = ringCanvas.getContext('2d');
    const centerX = ringCanvas.width / 2;
    const centerY = ringCanvas.height / 2;
    const maxRadius = ringCanvas.width / 2;
    for(let radius = 0; radius < maxRadius; radius++){
        const normalizedRadius = radius / maxRadius;
        let alpha = 0;
        let color = {r: 200, g: 180, b: 150};
        if(normalizedRadius > 0.45 && normalizedRadius < 0.92){
            if(normalizedRadius < 0.5){
                alpha = (normalizedRadius - 0.45) / 0.05;
            } else if(normalizedRadius > 0.88){
                alpha = (0.92 - normalizedRadius) / 0.04;
            } else {
                alpha = 0.8;
            }
            const variation = Math.sin(normalizedRadius * 100) * 0.1;
            alpha *= (1 + variation);
            if(normalizedRadius > 0.56 && normalizedRadius < 0.58){
                alpha *= 0.3;
            }
            if(normalizedRadius > 0.73 && normalizedRadius < 0.75){
                alpha *= 0.4;
            }
            const colorVar = Math.sin(normalizedRadius * 150) * 20;
            color.r = Math.max(0, Math.min(255, 200 + colorVar));
            color.g = Math.max(0, Math.min(255, 180 + colorVar * 0.8));
            color.b = Math.max(0, Math.min(255, 150 + colorVar * 0.6));
        }
        ringCtx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${alpha})`;
        ringCtx.lineWidth = 1.5;
        ringCtx.beginPath();
        ringCtx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ringCtx.stroke();
    }
    const ringTexture = new THREE.CanvasTexture(ringCanvas);
    const ringMaterial = new THREE.MeshStandardMaterial({
        map: ringTexture,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.95,
        roughness: 0.9,
        metalness: 0.05,
        alphaTest: 0.01
    });

    const rings = new THREE.Mesh(
        new THREE.RingGeometry(6.5, 10, 64),
        ringMaterial
    );
    rings.rotation.x = Math.PI / 2.2;
    rings.receiveShadow = true;
    saturn.add(rings);

    saturn.rotation.z = 0.1;
    scene.add(saturn);
}

function setupLighting(){
    const ambientLight = new THREE.AmbientLight(0x404040, 0.4);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xfff4e6, 3.5);
    sunLight.position.set(15, 8, 10);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.width = 4096;
    sunLight.shadow.mapSize.height = 4096;
    sunLight.shadow.camera.near = 0.5;
    sunLight.shadow.camera.far = 100;
    sunLight.shadow.camera.left = -20;
    sunLight.shadow.camera.right = 20;
    sunLight.shadow.camera.top = 20;
    sunLight.shadow.camera.bottom = -20;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xffd9a0, 1.2);
    rimLight.position.set(-10, 3, -8);
    scene.add(rimLight);

    const fillLight = new THREE.PointLight(0xffe4b5, 0.6);
    fillLight.position.set(5, -5, 8);
    scene.add(fillLight);
}

function setupControls(){
    controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 12;
    controls.maxDistance = 80;
    controls.enablePan = false;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.3;
    controls.minPolarAngle = Math.PI * 0.2;
    controls.maxPolarAngle = Math.PI * 0.8;
    controls.touches = {
        ONE: THREE.TOUCH.ROTATE,
        TWO: THREE.TOUCH.DOLLY_PAN
    };
}

function createStarfield(){
    const starsGeometry = new THREE.BufferGeometry();
    const starsMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.7,
        sizeAttenuation: true
    });

    const starsVertices = [];
    for (let i = 0; i < 10000; i++) {
        const x = (Math.random() - 0.5) * 2000;
        const y = (Math.random() - 0.5) * 2000;
        const z = (Math.random() - 0.5) * 2000;
        starsVertices.push(x, y, z);
    }
    starsGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(starsVertices, 3)
    );
    const stars = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(stars);
}

function onWindowResize(){
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
}

function animate(){
    requestAnimationFrame(animate);
    controls.update();
    saturn.rotation.y += 0.001;
    if(saturn.children[0]){
        saturn.children[0].rotation.y += 0.003;
    }
    renderer.render(scene, camera);
}

init();
