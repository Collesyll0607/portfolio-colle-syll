import React from 'react';
import { FlagshipProject } from '../data/portfolioData';

interface ProjectVisualProps {
  type: FlagshipProject['visualType'];
}

/**
 * Schémas d'architecture éditoriaux sur-mesure (palette sobre : #123B2A, #236B4A, #F8F7F2, #E6E8E1).
 * Chaque visuel illustre fidèlement l'architecture technique réelle du projet sans surcharge graphique.
 */
export const ProjectVisual: React.FC<ProjectVisualProps> = ({ type }) => {
  switch (type) {
    case 'edepot':
      return (
        <svg
          className="w-full h-full"
          viewBox="0 0 460 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Schéma d'architecture E-Dépôt : React 18 TypeScript, Spring Boot 3 JWT, PostgreSQL et Wave Sandbox"
        >
          <rect width="460" height="220" rx="12" fill="#F8F7F2" />
          {/* Lignes de flux */}
          <path
            d="M144 110 H178 M290 82 L322 66 M290 138 L322 154"
            stroke="#236B4A"
            strokeWidth="1.6"
            className="animate-data-flow"
          />

          {/* Label haut */}
          <text x="24" y="28" fill="#525B54" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            ARCHITECTURE FULL-STACK · CASAMANCE
          </text>
          <line x1="24" y1="38" x2="436" y2="38" stroke="#E6E8E1" strokeWidth="1" />

          {/* Frontend React */}
          <rect x="24" y="68" width="120" height="84" rx="10" fill="#FFFFFF" stroke="#E6E8E1" strokeWidth="1.5" />
          <rect x="24" y="68" width="120" height="22" rx="10" fill="#123B2A" />
          <rect x="24" y="80" width="120" height="10" fill="#123B2A" />
          <text x="84" y="83" textAnchor="middle" fill="#FFFFFF" fontSize="9" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            FRONTEND
          </text>
          <text x="84" y="112" textAnchor="middle" fill="#202820" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="800">
            React 18 · TS
          </text>
          <text x="84" y="130" textAnchor="middle" fill="#525B54" fontSize="9" fontFamily="Inter, sans-serif">
            4 Rôles &amp; Carte GPS
          </text>

          {/* Backend Spring Boot */}
          <rect x="178" y="62" width="112" height="96" rx="10" fill="#123B2A" />
          <text x="234" y="88" textAnchor="middle" fill="#A9D3BE" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            API REST · JWT
          </text>
          <text x="234" y="111" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="800">
            Spring Boot 3
          </text>
          <text x="234" y="129" textAnchor="middle" fill="#E6E8E1" fontSize="9" fontFamily="Inter, sans-serif">
            Offres &amp; Expéditions
          </text>
          <text x="234" y="144" textAnchor="middle" fill="#A9D3BE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Docker
          </text>

          {/* PostgreSQL */}
          <rect x="322" y="50" width="114" height="52" rx="9" fill="#FFFFFF" stroke="#236B4A" strokeWidth="1.4" />
          <text x="379" y="73" textAnchor="middle" fill="#123B2A" fontSize="10.5" fontFamily="Manrope, sans-serif" fontWeight="800">
            PostgreSQL
          </text>
          <text x="379" y="89" textAnchor="middle" fill="#525B54" fontSize="8.5" fontFamily="Inter, sans-serif">
            Persistance relationnelle
          </text>

          {/* Wave Sandbox */}
          <rect x="322" y="118" width="114" height="52" rx="9" fill="#EBF2EE" stroke="#236B4A" strokeWidth="1.2" />
          <text x="379" y="141" textAnchor="middle" fill="#123B2A" fontSize="10.5" fontFamily="Manrope, sans-serif" fontWeight="800">
            Wave Sandbox
          </text>
          <text x="379" y="157" textAnchor="middle" fill="#236B4A" fontSize="8.5" fontFamily="Inter, sans-serif">
            Séquestre &amp; Paiement
          </text>

          {/* Footer metadata */}
          <text x="24" y="198" fill="#737D75" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Producteurs · Commerçants · Transporteurs · Destinataires
          </text>
        </svg>
      );

    case 'mamacare':
      return (
        <svg
          className="w-full h-full"
          viewBox="0 0 460 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Architecture fonctionnelle MamaCare IA : Streamlit, PEV Sénégal, Triage OMS/PCIME, Nutrition OMS et Gemini API"
        >
          <rect width="460" height="220" rx="12" fill="#F8F7F2" />
          <text x="24" y="28" fill="#525B54" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            PRÉVENTION &amp; ORIENTATION SANTÉ · 0–5 ANS
          </text>
          <line x1="24" y1="38" x2="436" y2="38" stroke="#E6E8E1" strokeWidth="1" />

          {/* Flux */}
          <path
            d="M142 110 H174 M308 110 H336"
            stroke="#236B4A"
            strokeWidth="1.6"
            className="animate-data-flow"
          />

          {/* Interface Streamlit */}
          <rect x="24" y="64" width="118" height="92" rx="10" fill="#123B2A" />
          <text x="83" y="88" textAnchor="middle" fill="#A9D3BE" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            PYTHON · WEB
          </text>
          <text x="83" y="110" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontFamily="Manrope, sans-serif" fontWeight="800">
            MamaCare IA
          </text>
          <text x="83" y="128" textAnchor="middle" fill="#E6E8E1" fontSize="9" fontFamily="Inter, sans-serif">
            Streamlit · 4 Langues
          </text>
          <text x="83" y="143" textAnchor="middle" fill="#A9D3BE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Profils Enfants
          </text>

          {/* 3 Modules centraux */}
          <rect x="174" y="52" width="134" height="34" rx="8" fill="#FFFFFF" stroke="#236B4A" strokeWidth="1.4" />
          <text x="241" y="73" textAnchor="middle" fill="#123B2A" fontSize="9.5" fontFamily="Manrope, sans-serif" fontWeight="700">
            Vaccination PEV · PDF
          </text>

          <rect x="174" y="93" width="134" height="34" rx="8" fill="#FFFFFF" stroke="#E6E8E1" strokeWidth="1.4" />
          <text x="241" y="114" textAnchor="middle" fill="#202820" fontSize="9.5" fontFamily="Manrope, sans-serif" fontWeight="700">
            Triage OMS / PCIME
          </text>

          <rect x="174" y="134" width="134" height="34" rx="8" fill="#FFFFFF" stroke="#E6E8E1" strokeWidth="1.4" />
          <text x="241" y="155" textAnchor="middle" fill="#202820" fontSize="9.5" fontFamily="Manrope, sans-serif" fontWeight="700">
            Courbes Croissance OMS
          </text>

          {/* Backend IA & Data */}
          <rect x="336" y="64" width="100" height="92" rx="10" fill="#EBF2EE" stroke="#236B4A" strokeWidth="1.3" />
          <text x="386" y="92" textAnchor="middle" fill="#123B2A" fontSize="10" fontFamily="Manrope, sans-serif" fontWeight="800">
            Gemini API
          </text>
          <line x1="352" y1="104" x2="420" y2="104" stroke="#C8D8CF" strokeWidth="1" />
          <text x="386" y="123" textAnchor="middle" fill="#236B4A" fontSize="9.5" fontFamily="Manrope, sans-serif" fontWeight="700">
            MySQL / SQLite
          </text>
          <text x="386" y="140" textAnchor="middle" fill="#525B54" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            ReportLab · Docker
          </text>

          <text x="24" y="198" fill="#737D75" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Orientation &amp; Prévention · Ne remplace pas un professionnel de santé
          </text>
        </svg>
      );

    case 'youtube-pipeline':
      return (
        <svg
          className="w-full h-full"
          viewBox="0 0 460 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Pipeline Data Engineering YouTube : API YouTube, Apache Kafka, Apache Hive, Snowflake schéma en étoile et TextBlob"
        >
          <rect width="460" height="220" rx="12" fill="#F8F7F2" />
          <text x="24" y="28" fill="#525B54" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            PIPELINE STREAMING · SCHÉMA EN ÉTOILE &amp; SENTIMENTS
          </text>
          <line x1="24" y1="38" x2="436" y2="38" stroke="#E6E8E1" strokeWidth="1" />

          {/* Connecteurs */}
          <path
            d="M104 108 H134 M218 108 H248 M326 84 L350 74 M326 132 L350 142"
            stroke="#236B4A"
            strokeWidth="1.6"
            className="animate-data-flow"
          />

          {/* 1. API YouTube */}
          <rect x="20" y="74" width="84" height="68" rx="9" fill="#FFFFFF" stroke="#E6E8E1" strokeWidth="1.5" />
          <text x="62" y="102" textAnchor="middle" fill="#123B2A" fontSize="10" fontFamily="Manrope, sans-serif" fontWeight="800">
            YouTube
          </text>
          <text x="62" y="118" textAnchor="middle" fill="#525B54" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            API · Python
          </text>

          {/* 2. Kafka */}
          <rect x="134" y="74" width="84" height="68" rx="9" fill="#123B2A" />
          <text x="176" y="102" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="Manrope, sans-serif" fontWeight="800">
            Kafka
          </text>
          <text x="176" y="118" textAnchor="middle" fill="#A9D3BE" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Ingestion Flux
          </text>

          {/* 3. Hive + Snowflake */}
          <rect x="248" y="56" width="78" height="46" rx="8" fill="#FFFFFF" stroke="#236B4A" strokeWidth="1.4" />
          <text x="287" y="76" textAnchor="middle" fill="#123B2A" fontSize="10" fontFamily="Manrope, sans-serif" fontWeight="800">
            Hive
          </text>
          <text x="287" y="91" textAnchor="middle" fill="#525B54" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Stockage SQL
          </text>

          <rect x="248" y="114" width="78" height="46" rx="8" fill="#236B4A" />
          <text x="287" y="134" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="Manrope, sans-serif" fontWeight="800">
            Snowflake
          </text>
          <text x="287" y="149" textAnchor="middle" fill="#E6E8E1" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Star Schema
          </text>

          {/* 4. NLP Sentiments */}
          <rect x="350" y="56" width="90" height="104" rx="9" fill="#EBF2EE" stroke="#236B4A" strokeWidth="1.3" />
          <text x="395" y="77" textAnchor="middle" fill="#123B2A" fontSize="9.5" fontFamily="Manrope, sans-serif" fontWeight="800">
            TextBlob NLP
          </text>
          <rect x="362" y="88" width="66" height="18" rx="4" fill="#FFFFFF" />
          <text x="395" y="100" textAnchor="middle" fill="#123B2A" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            + Positif
          </text>
          <rect x="362" y="111" width="66" height="18" rx="4" fill="#FFFFFF" />
          <text x="395" y="123" textAnchor="middle" fill="#525B54" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            · Neutre
          </text>
          <rect x="362" y="134" width="66" height="18" rx="4" fill="#FFFFFF" />
          <text x="395" y="146" textAnchor="middle" fill="#202820" fontSize="8" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            − Négatif
          </text>

          <text x="24" y="198" fill="#737D75" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Fact_Youtube · Dim_Video · Dim_Channel · Dim_Time
          </text>
        </svg>
      );

    case 'ml-housing':
      return (
        <svg
          className="w-full h-full"
          viewBox="0 0 460 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="Pipeline Machine Learning Prédiction des loyers : Pandas, Random Forest Scikit-learn, R² ≈ 0,767 et interface Gradio"
        >
          <rect width="460" height="220" rx="12" fill="#F8F7F2" />
          <text x="24" y="28" fill="#525B54" fontSize="9.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            MODÉLISATION PRÉDICTIVE · RANDOM FOREST &amp; GRADIO
          </text>
          <line x1="24" y1="38" x2="436" y2="38" stroke="#E6E8E1" strokeWidth="1" />

          {/* Graphique de régression sobre */}
          <rect x="24" y="56" width="194" height="114" rx="10" fill="#FFFFFF" stroke="#E6E8E1" strokeWidth="1.5" />
          <line x1="46" y1="150" x2="198" y2="150" stroke="#E6E8E1" strokeWidth="1.2" />
          <line x1="46" y1="74" x2="46" y2="150" stroke="#E6E8E1" strokeWidth="1.2" />
          <line x1="54" y1="140" x2="188" y2="82" stroke="#123B2A" strokeWidth="2" />
          <circle cx="64" cy="136" r="3.5" fill="#236B4A" />
          <circle cx="84" cy="124" r="3.5" fill="#123B2A" />
          <circle cx="102" cy="122" r="3.5" fill="#236B4A" />
          <circle cx="124" cy="108" r="3.5" fill="#123B2A" />
          <circle cx="148" cy="102" r="3.5" fill="#236B4A" />
          <circle cx="172" cy="88" r="3.5" fill="#123B2A" />
          <text x="122" y="164" textAnchor="middle" fill="#737D75" fontSize="8" fontFamily="JetBrains Mono, monospace">
            Prédictions vs Valeurs réelles
          </text>

          {/* Connecteur */}
          <path d="M218 113 H248" stroke="#236B4A" strokeWidth="1.6" className="animate-data-flow" />

          {/* Carte Métrique + Gradio */}
          <rect x="248" y="56" width="188" height="114" rx="10" fill="#123B2A" />
          <text x="342" y="81" textAnchor="middle" fill="#A9D3BE" fontSize="8.5" fontFamily="JetBrains Mono, monospace" fontWeight="600">
            SCIKIT-LEARN · PANDAS
          </text>
          <text x="342" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontFamily="Manrope, sans-serif" fontWeight="800">
            Random Forest
          </text>
          <rect x="276" y="118" width="132" height="26" rx="6" fill="#236B4A" />
          <text x="342" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="JetBrains Mono, monospace" fontWeight="700">
            R² ≈ 0,767
          </text>
          <text x="342" y="160" textAnchor="middle" fill="#E6E8E1" fontSize="8.5" fontFamily="Inter, sans-serif">
            Interface interactive Gradio
          </text>

          <text x="24" y="198" fill="#737D75" fontSize="8.5" fontFamily="JetBrains Mono, monospace">
            Nettoyage · Feature Engineering · Validation · Déploiement Gradio
          </text>
        </svg>
      );
  }
};
