import { useMemo, useRef, useState } from "react";
import { GeoJSON, MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import keralaDistricts from "../data/kerala-districts.json";
import { districtAgentCounts, getTierForCount, TIERS } from "../data/keralaAgents";

const KERALA_CENTER = [10.3, 76.4];

export default function KeralaMap() {
  const geoJsonRef = useRef(null);
  const [selected, setSelected] = useState(null);

  const totalAgents = useMemo(
    () => Object.values(districtAgentCounts).reduce((sum, n) => sum + n, 0),
    []
  );
  const districtCount = Object.keys(districtAgentCounts).length;

  function styleForFeature(feature) {
    const count = districtAgentCounts[feature.properties.DISTRICT] ?? 0;
    const tier = getTierForCount(count);
    return {
      fillColor: tier.color,
      fillOpacity: 0.65,
      color: "#ffffff",
      weight: 1.5,
    };
  }

  function onEachFeature(feature, layer) {
    const name = feature.properties.DISTRICT;
    const count = districtAgentCounts[name] ?? 0;
    layer.bindTooltip(`${name} — ${count} agent${count === 1 ? "" : "s"}`, {
      sticky: true,
    });
    layer.on({
      mouseover: (e) => {
        e.target.setStyle({ weight: 3, color: "#1e293b", fillOpacity: 0.85 });
      },
      mouseout: (e) => {
        geoJsonRef.current?.resetStyle(e.target);
      },
      click: () => {
        setSelected({ name, count });
      },
    });
  }

  return (
    <div className="overflow-hidden rounded-xl shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-b border-slate-200 bg-white px-4 py-3 text-sm">
        <span className="font-bold text-slate-900">{totalAgents} Agents</span>
        <span className="text-slate-500">across {districtCount} districts</span>
        {selected && (
          <span className="ml-auto rounded-md bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
            {selected.name}: {selected.count} agent{selected.count === 1 ? "" : "s"}
          </span>
        )}
      </div>

      <div className="relative h-[420px] w-full">
        <MapContainer
          center={KERALA_CENTER}
          zoom={7}
          scrollWheelZoom={false}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <GeoJSON
            ref={geoJsonRef}
            data={keralaDistricts}
            style={styleForFeature}
            onEachFeature={onEachFeature}
          />
        </MapContainer>

        <div className="absolute bottom-3 right-3 z-[1000] rounded-lg bg-white/95 p-3 text-xs shadow-md ring-1 ring-slate-200">
          <p className="mb-2 font-bold text-slate-700">Agent Coverage</p>
          <ul className="space-y-1">
            {TIERS.map((tier) => (
              <li key={tier.label} className="flex items-center gap-2">
                <span
                  className="h-3 w-3 rounded-sm"
                  style={{ backgroundColor: tier.color }}
                />
                <span className="text-slate-600">{tier.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
