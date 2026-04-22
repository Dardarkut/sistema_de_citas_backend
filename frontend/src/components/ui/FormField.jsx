const FormField = ({ label, id, children, hint }) => {
  return (
    <label htmlFor={id} className="block">
      <span className="label-text">{label}</span>
      {children}
      {hint && <span className="mt-2 block text-xs text-slate-500">{hint}</span>}
    </label>
  );
};

export default FormField;
