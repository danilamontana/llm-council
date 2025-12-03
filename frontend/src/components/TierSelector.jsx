import { useState, useEffect } from 'react';
import { api } from '../api';
import './TierSelector.css';

/**
 * TierSelector - компонент для выбора между бесплатной и премиум версией.
 */
function TierSelector({ selectedTier, onTierChange, disabled }) {
  const [tiers, setTiers] = useState(null);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    loadTiers();
  }, []);

  const loadTiers = async () => {
    try {
      const data = await api.getTiers();
      setTiers(data.tiers);
    } catch (error) {
      console.error('Failed to load tiers:', error);
    }
  };

  if (!tiers) {
    return null;
  }

  const currentTier = tiers[selectedTier];

  return (
    <div className="tier-selector">
      <button 
        className={`tier-toggle ${selectedTier} ${disabled ? 'disabled' : ''}`}
        onClick={() => !disabled && setIsExpanded(!isExpanded)}
        disabled={disabled}
      >
        <span className="tier-icon">
          {selectedTier === 'free' ? '🆓' : '⭐'}
        </span>
        <span className="tier-name">{currentTier?.name}</span>
        <span className="tier-arrow">{isExpanded ? '▲' : '▼'}</span>
      </button>

      {isExpanded && (
        <div className="tier-dropdown">
          {Object.entries(tiers).map(([tierKey, tierConfig]) => (
            <button
              key={tierKey}
              className={`tier-option ${tierKey} ${selectedTier === tierKey ? 'selected' : ''}`}
              onClick={() => {
                onTierChange(tierKey);
                setIsExpanded(false);
              }}
            >
              <div className="tier-option-header">
                <span className="tier-option-icon">
                  {tierKey === 'free' ? '🆓' : '⭐'}
                </span>
                <span className="tier-option-name">{tierConfig.name}</span>
                {tierConfig.price === 0 && (
                  <span className="tier-badge free">Бесплатно</span>
                )}
                {tierConfig.price > 0 && (
                  <span className="tier-badge premium">Платно</span>
                )}
              </div>
              <p className="tier-option-description">{tierConfig.description}</p>
              <div className="tier-option-models">
                <span className="models-label">Модели:</span>
                <ul className="models-list">
                  {tierConfig.council_models.map((model, idx) => (
                    <li key={idx} className="model-item">
                      {formatModelName(model)}
                    </li>
                  ))}
                </ul>
                <div className="chairman-info">
                  <span className="chairman-label">Председатель:</span>
                  <span className="chairman-model">{formatModelName(tierConfig.chairman_model)}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Форматирует имя модели для отображения.
 */
function formatModelName(model) {
  // Убираем provider/ prefix и :free suffix для читаемости
  let name = model.split('/').pop();
  name = name.replace(':free', '');
  return name;
}

export default TierSelector;

