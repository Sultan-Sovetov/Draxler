"use client";

import dynamic from "next/dynamic";

const CarConfigurator = dynamic(() => import("@/components/CarConfigurator"), { ssr: false });

export default function RecordClient({ width, height, fov, car, color, exposure }: { width: number; height: number; fov: number; car?: string; color?: string; exposure?: number }) {
    return (
        <div style={{ position: "fixed", left: 0, top: 0, width, height, zIndex: 9999 }}>
            <div style={{ width, height }} className="dev-record-frame">
                <CarConfigurator recordMode recordFov={fov} initialModelPath={car} initialCarColor={color} toneMappingExposure={exposure} />
            </div>
            <style>{`.dev-record-frame .car-configurator-section{width:${width}px;height:${height}px;min-height:0}`}</style>
        </div>
    );
}
