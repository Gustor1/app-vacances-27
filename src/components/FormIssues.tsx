import { AlertCircle } from 'lucide-react';
import { useLocale } from '../i18n';
import type { FieldIssue } from '../form-validation';

/** Errors shown right above a form's actions, so a tap on the submit button always
 * gets a visible answer even when the invalid field is scrolled out of view. */
export function FormIssues({ issues }: { issues: FieldIssue[] }) {
  const { t } = useLocale();
  if (!issues.length) return null;
  return <div className="form-issues" role="alert">
    <p><AlertCircle size={16} aria-hidden="true"/>{t(issues.length === 1 ? 'Un champ est à corriger.' : '{count} champs sont à corriger.', { count: issues.length })}</p>
    <ul>{issues.map(issue => <li key={issue.name + issue.message}>{issue.label ? <strong>{t('{label} :', { label: issue.label })} </strong> : null}{issue.message}</li>)}</ul>
  </div>;
}
