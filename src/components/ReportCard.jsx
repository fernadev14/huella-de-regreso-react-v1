export default function ReportCard({ item, onEdit, onDelete, isOwner }){
  return (
    <div className="card p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <span className="badge">{item.type || '-'}</span>
        <span className="text-xs text-slate-400">{(item.city||'-')} / {(item.neighborhood||'-')}</span>
      </div>
      <h4 className="text-lg font-semibold">{item.petName || '(sin nombre)'}</h4>
      {item.photoUrl ? (
        <img src={item.photoUrl} alt="" className="w-full h-48 object-cover rounded-xl" />
      ) : null}
      <p className="text-sm text-slate-300">{item.description || ''}</p>
      <div className="text-xs text-slate-400">Contacto: {(item.contactPhone||'-')} · {(item.contactEmail||'-')}</div>
      <div className="flex items-center gap-2 mt-2">
        {isOwner ? (
          <>
            <button className="btn btn-primary" onClick={() => onEdit(item)}>Editar</button>
            <button className="btn" onClick={() => onDelete(item)}>Eliminar</button>
          </>
        ) : <span className="text-xs text-slate-500">Solo el autor puede editar/eliminar.</span>}
      </div>
    </div>
  )
}
