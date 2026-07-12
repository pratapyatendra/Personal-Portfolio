"use client";

import { useEffect, useRef } from "react";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  color: string;
}

interface Packet {
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  progress: number;
  speed: number;
  color: string;
  width: number;
}

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -1000, y: -1000, active: false });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle nodes configuration
    const nodes: Node[] = [];
    const nodeCount = Math.min(45, Math.floor((width * height) / 32000));
    
    // Data packets configuration
    const packets: Packet[] = [];
    const maxPackets = 25;

    // Initialize nodes
    const colors = ["#0078d4", "#7c3aed", "#d4af37"];
    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        radius: Math.random() * 2 + 1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    // Grid details for packets
    const gridSpacing = 60;

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.active = true;
    };

    const handleMouseLeave = () => {
      mouseRef.current.x = -1000;
      mouseRef.current.y = -1000;
      mouseRef.current.active = false;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // Function to generate data packets
    const spawnPacket = () => {
      if (packets.length >= maxPackets) return;

      const color = colors[Math.floor(Math.random() * colors.length)];
      const horizontal = Math.random() > 0.5;

      if (horizontal) {
        const startY = Math.floor((Math.random() * height) / gridSpacing) * gridSpacing;
        const speed = Math.random() * 1.5 + 1.2;
        const leftToRight = Math.random() > 0.5;
        packets.push({
          startX: leftToRight ? -50 : width + 50,
          startY: startY,
          endX: leftToRight ? width + 50 : -50,
          endY: startY,
          progress: 0,
          speed: speed / width,
          color: color,
          width: Math.random() * 25 + 10,
        });
      } else {
        const startX = Math.floor((Math.random() * width) / gridSpacing) * gridSpacing;
        const speed = Math.random() * 1.5 + 1.2;
        const topToBottom = Math.random() > 0.5;
        packets.push({
          startX: startX,
          startY: topToBottom ? -50 : height + 50,
          endX: startX,
          endY: topToBottom ? height + 50 : -50,
          progress: 0,
          speed: speed / height,
          color: color,
          width: Math.random() * 25 + 10,
        });
      }
    };

    // Draw background loop
    const render = () => {
      ctx.fillStyle = "#030712";
      ctx.fillRect(0, 0, width, height);

      // Draw faint background grid
      ctx.strokeStyle = "rgba(212, 175, 55, 0.015)";
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw active cursor glow
      if (mouseRef.current.active) {
        const radialGlow = ctx.createRadialGradient(
          mouseRef.current.x,
          mouseRef.current.y,
          0,
          mouseRef.current.x,
          mouseRef.current.y,
          120
        );
        radialGlow.addColorStop(0, "rgba(212, 175, 55, 0.03)");
        radialGlow.addColorStop(0.5, "rgba(124, 58, 237, 0.005)");
        radialGlow.addColorStop(1, "rgba(3, 7, 18, 0)");
        ctx.fillStyle = radialGlow;
        ctx.beginPath();
        ctx.arc(mouseRef.current.x, mouseRef.current.y, 120, 0, Math.PI * 2);
        ctx.fill();
      }

      // Spawn packets at intervals
      if (Math.random() < 0.08) {
        spawnPacket();
      }

      // Update and draw packets
      for (let i = packets.length - 1; i >= 0; i--) {
        const p = packets[i];
        p.progress += p.speed;

        if (p.progress >= 1) {
          packets.splice(i, 1);
          continue;
        }

        const currentX = p.startX + (p.endX - p.startX) * p.progress;
        const currentY = p.startY + (p.endY - p.startY) * p.progress;

        const isHorizontal = p.startY === p.endY;

        // Draw glowing light beam for data packet
        const gradient = ctx.createLinearGradient(
          isHorizontal ? currentX - p.width : currentX,
          isHorizontal ? currentY : currentY - p.width,
          isHorizontal ? currentX + p.width : currentX,
          isHorizontal ? currentY : currentY + p.width
        );
        gradient.addColorStop(0, "rgba(3,7,18,0)");
        gradient.addColorStop(0.5, p.color);
        gradient.addColorStop(1, "rgba(3,7,18,0)");

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        if (isHorizontal) {
          ctx.moveTo(currentX - p.width, currentY);
          ctx.lineTo(currentX + p.width, currentY);
        } else {
          ctx.moveTo(currentX, currentY - p.width);
          ctx.lineTo(currentX, currentY + p.width);
        }
        ctx.stroke();

        // Draw head particle
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(currentX, currentY, 1, 0, Math.PI * 2);
        ctx.fill();
      }

      // Update and draw nodes
      nodes.forEach((node, i) => {
        // Move
        node.x += node.vx;
        node.y += node.vy;

        // Bounce on boundaries
        if (node.x < 0 || node.x > width) node.vx *= -1;
        if (node.y < 0 || node.y > height) node.vy *= -1;

        // Mouse attraction/repulsion
        if (mouseRef.current.active) {
          const dx = node.x - mouseRef.current.x;
          const dy = node.y - mouseRef.current.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 100) {
            const force = (100 - dist) / 100;
            node.x += (dx / dist) * force * 1.2;
            node.y += (dy / dist) * force * 1.2;
          }
        }

        // Draw node
        ctx.fillStyle = node.color;
        ctx.globalAlpha = 0.6;
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1.0;

        // Check connections
        for (let j = i + 1; j < nodes.length; j++) {
          const nodeB = nodes[j];
          const dx = node.x - nodeB.x;
          const dy = node.y - nodeB.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 100) {
            const opacity = (100 - dist) / 100 * 0.03;
            ctx.strokeStyle = `rgba(212, 175, 55, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            ctx.moveTo(node.x, node.y);
            ctx.lineTo(nodeB.x, nodeB.y);
            ctx.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 w-full h-full pointer-events-none z-0" />;
}
