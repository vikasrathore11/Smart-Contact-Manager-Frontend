import { useParams } from "react-router-dom";
import { EditModal } from "../Component/EditModal";

export default function EditContactPage() {
  const { id } = useParams(); 

  return (
    <EditModal
      contactId={id}
      onClose={() => window.history.back()} 
      onUpdated={() => window.location.reload()} 
    />
  );
}

