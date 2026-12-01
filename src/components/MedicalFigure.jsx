import React, { useState } from 'react';
import { IMAGE_REGISTRY } from '../data/imageRegistry';
import {
  HeroLungsSvg,
  RespiratorySystemSvg,
  AlveoliStructureSvg,
  GasExchangeSvg,
} from './svg/AnatomySvgs';
import {
  MycobacteriumSvg,
  PathogenesisSvg,
  GranulomaSvg,
  LatentVsActiveSvg,
  NormalVsTbLungsSvg,
  ChestXraySvg,
  ZiehlNeelsenSvg,
  GenericLabSvg,
} from './svg/PathologyAndDiagSvgs';

function renderFallbackSvg(id) {
  switch (id) {
    case 'HERO_LUNGS':
      return <HeroLungsSvg />;
    case 'MYCOBACTERIUM_TUBERCULOSIS':
      return <MycobacteriumSvg />;
    case 'RESPIRATORY_SYSTEM':
      return <RespiratorySystemSvg />;
    case 'ALVEOLI_STRUCTURE':
      return <AlveoliStructureSvg />;
    case 'ALVEOLAR_GAS_EXCHANGE':
      return <GasExchangeSvg />;
    case 'TB_PATHOGENESIS':
      return <PathogenesisSvg />;
    case 'GRANULOMA_HISTOLOGY':
      return <GranulomaSvg />;
    case 'LATENT_VS_ACTIVE_TB':
      return <LatentVsActiveSvg />;
    case 'NORMAL_VS_TB_LUNGS':
      return <NormalVsTbLungsSvg />;
    case 'TB_CHEST_XRAY':
      return <ChestXraySvg cavitary={false} />;
    case 'TB_CAVITATION':
      return <ChestXraySvg cavitary={true} />;
    case 'ZIEHL_NEELSEN_STAIN':
      return <ZiehlNeelsenSvg />;
    case 'GENEXPERT_MACHINE':
      return <GenericLabSvg title="GENEXPERT MTB/RIF" subtitle="Real-time PCR & rpoB resistance" />;
    case 'TB_DIAGNOSTIC_LAB':
      return <GenericLabSvg title="CULTURE & DST" subtitle="Confirmatory growth & susceptibility" />;
    case 'TB_TREATMENT':
      return <GenericLabSvg title="RIPE COMBINATION" subtitle="2 mo Intensive + 4 mo Continuation" />;
    case 'BCG_VACCINATION':
      return <GenericLabSvg title="BCG IMMUNIZATION" subtitle="Pediatric severe TB protection" />;
    case 'TB_PREVENTION':
      return <GenericLabSvg title="INFECTION CONTROL" subtitle="Ventilation, hygiene & N95/FFP2" />;
    default:
      return <GenericLabSvg title={id} subtitle="Medical visual placeholder" />;
  }
}

/**
 * MedicalFigure renders a real supplied image from IMAGE_REGISTRY when available,
 * or falls back seamlessly to a labeled scientific SVG diagram with identifiable
 * placeholder metadata so the presenter can replace assets easily later.
 */
export function MedicalFigure({ id, showPlaceholders = true, customCaption }) {
  const entry = IMAGE_REGISTRY[id];
  const [imgFailed, setImgFailed] = useState(false);

  if (!entry) return null;

  const hasSuppliedImage = Boolean(entry.src) && !imgFailed;

  return (
    <figure className="med-figure">
      <div
        className="med-figure-frame"
        style={{ aspectRatio: entry.aspectRatio }}
      >
        {hasSuppliedImage ? (
          <img
            src={entry.src}
            alt={entry.alt}
            loading="lazy"
            className="med-figure-img"
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="med-figure-svg-wrap" aria-label={entry.alt}>
            {renderFallbackSvg(entry.id)}
          </div>
        )}

        {!hasSuppliedImage && showPlaceholders && (
          <>
            <span className="med-placeholder-badge">{entry.placeholderTag}</span>
            <span className="med-placeholder-path">{entry.suggestedPath}</span>
          </>
        )}
      </div>

      <figcaption className="med-figure-caption">
        <span>{customCaption || entry.caption}</span>
        <span className="med-figure-code">{entry.id}</span>
      </figcaption>
    </figure>
  );
}
