import { useState } from 'react';
import { motion } from 'framer-motion';
import { Scale, Copy, Check } from 'lucide-react';
import StreamingText from './StreamingText';
import ThinkingIndicator from './ThinkingIndicator';

import { useCatalogProviders } from '../../stores/modelCatalogStore';
import { prettifyModelId } from '../../lib/modelCatalog';

interface MasterVerdictProps {
  content: string;
  /** Provider and model id of the master model that wrote (or is writing) the verdict. */
  provider?: string;
  model?: string;
  isStreaming?: boolean;
  isThinking?: boolean;
}

export default function MasterVerdict({
  content,
  provider,
  model,
  isStreaming = false,
  isThinking = false,
}: MasterVerdictProps) {
  const [copied, setCopied] = useState(false);
  const providers = useCatalogProviders();
  const modelName = model
    ? providers.find((p) => p.id === provider)?.models.find((m) => m.id === model)?.name ??
      prettifyModelId(model)
    : '';

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <motion.div
      className="px-6 py-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="rounded-[var(--radius-lg)] border-2 border-[var(--color-accent)] bg-[var(--color-bg-verdict)] p-5">
        <div className="flex gap-4">
          <div className="flex-shrink-0 w-9 h-9 rounded-full bg-[var(--color-accent)] flex items-center justify-center">
            <Scale size={18} className="text-white" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-sm font-bold text-[var(--color-accent)] uppercase tracking-wide">
                Final Verdict
              </span>
              {modelName && (
                <span className="text-sm font-semibold text-[var(--color-text-primary)]">
                  {modelName}
                </span>
              )}
              {modelName && provider && (
                <span className="text-xs px-2 py-0.5 rounded-full font-medium bg-[var(--color-accent)]/15 text-[var(--color-accent)]">
                  {provider === 'lmstudio' ? 'LM Studio' : provider}
                </span>
              )}
              {content && !isThinking && (
                <button
                  onClick={handleCopy}
                  className="ml-auto p-1.5 rounded-[var(--radius-sm)] text-[var(--color-text-tertiary)] hover:text-[var(--color-accent)] hover:bg-[var(--color-bg-hover)] transition-colors"
                  title={copied ? 'Copied!' : 'Copy verdict'}
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              )}
            </div>

            {isThinking && !content ? (
              <ThinkingIndicator modelName={modelName || 'Master Judge'} color="var(--color-accent)" />
            ) : (
              <StreamingText content={content} isStreaming={isStreaming} />
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
