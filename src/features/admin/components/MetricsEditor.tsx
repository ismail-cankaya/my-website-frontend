"use client";

import { useTranslations } from "next-intl";
import { useId } from "react";

import { TextField } from "@/components/ui/TextField";
import { LOCALES, type AppLocale } from "@/lib/i18n/routing";

import {
  METRIC_FORMATS,
  PROJECT_LIMITS,
  type MetricFormat,
  type ProjectDraftMetric,
} from "../types";
import styles from "./MetricsEditor.module.css";
import { NumberField } from "./NumberField";

const DECIMAL_CHOICES = [0, 1, 2, 3] as const;

type MetricsEditorProps = {
  metrics: ProjectDraftMetric[];
  onChange: (metrics: ProjectDraftMetric[]) => void;
  // Translated error of one metric field ("metrics.0.value"), if any.
  errorFor?: (path: string) => string | undefined;
};

function replaceAt<T>(items: T[], index: number, item: T): T[] {
  return items.map((current, position) => (position === index ? item : current));
}

function swap<T>(items: T[], index: number, target: number): T[] {
  const swapped = [...items];
  [swapped[index], swapped[target]] = [swapped[target], swapped[index]];
  return swapped;
}

// The project's results ("%40 daha hızlı"): one row per metric with the number,
// its format, decimals and a label in each language. At most 6.
export function MetricsEditor({ metrics, onChange, errorFor }: MetricsEditorProps) {
  const t = useTranslations("admin.form");
  const idPrefix = useId();

  function update(index: number, changes: Partial<ProjectDraftMetric>) {
    onChange(replaceAt(metrics, index, { ...metrics[index], ...changes }));
  }

  function updateLabel(index: number, locale: AppLocale, text: string) {
    update(index, { label: { ...metrics[index].label, [locale]: text } });
  }

  function add() {
    const metric = {
      value: null,
      format: "number" as const,
      decimals: null,
      label: { tr: "", en: "" },
    };
    onChange([...metrics, metric]);
  }

  return (
    <div className={styles.editor}>
      {metrics.map((metric, index) => {
        const path = `metrics.${index}`;
        return (
          <fieldset key={index} className={styles.row}>
            <legend className={styles.legend}>{t("metricNumber", { number: index + 1 })}</legend>
            <div className={styles.numbers}>
              <NumberField
                label={t("metricValue")}
                value={metric.value}
                allowDecimals
                onChange={(value) => update(index, { value })}
                error={errorFor?.(`${path}.value`)}
              />
              <div className={styles.selectField}>
                <label htmlFor={`${idPrefix}-format-${index}`}>{t("metricFormat")}</label>
                <select
                  id={`${idPrefix}-format-${index}`}
                  className={styles.select}
                  value={metric.format}
                  onChange={(event) =>
                    update(index, { format: event.target.value as MetricFormat })
                  }
                >
                  {METRIC_FORMATS.map((format) => (
                    <option key={format} value={format}>
                      {t(`metricFormats.${format}`)}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.selectField}>
                <label htmlFor={`${idPrefix}-decimals-${index}`}>{t("metricDecimals")}</label>
                <select
                  id={`${idPrefix}-decimals-${index}`}
                  className={styles.select}
                  value={metric.decimals ?? ""}
                  onChange={(event) =>
                    update(index, {
                      decimals: event.target.value === "" ? null : Number(event.target.value),
                    })
                  }
                >
                  <option value="">{t("metricDecimalsAuto")}</option>
                  {DECIMAL_CHOICES.map((decimals) => (
                    <option key={decimals} value={decimals}>
                      {decimals}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className={styles.labels}>
              {LOCALES.map((locale) => (
                <TextField
                  key={locale}
                  label={t(`metricLabel.${locale}`)}
                  value={metric.label[locale]}
                  maxLength={PROJECT_LIMITS.metricLabel}
                  onChange={(event) => updateLabel(index, locale, event.target.value)}
                  error={errorFor?.(`${path}.label.${locale}`)}
                />
              ))}
            </div>
            <div className={styles.rowActions}>
              <button
                type="button"
                className={styles.textButton}
                disabled={index === 0}
                onClick={() => onChange(swap(metrics, index, index - 1))}
              >
                {t("moveMetricUp")}
              </button>
              <button
                type="button"
                className={styles.textButton}
                disabled={index === metrics.length - 1}
                onClick={() => onChange(swap(metrics, index, index + 1))}
              >
                {t("moveMetricDown")}
              </button>
              <button
                type="button"
                className={`${styles.textButton} ${styles.danger}`}
                onClick={() => onChange(metrics.filter((_, position) => position !== index))}
              >
                {t("removeMetric")}
              </button>
            </div>
          </fieldset>
        );
      })}
      <div>
        <button
          type="button"
          className={styles.addButton}
          disabled={metrics.length >= PROJECT_LIMITS.metrics}
          onClick={add}
        >
          {t("addMetric")}
        </button>
        {metrics.length >= PROJECT_LIMITS.metrics && (
          <p className={styles.hint}>{t("metricsFull")}</p>
        )}
      </div>
    </div>
  );
}
