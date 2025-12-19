import { useEffect, useState } from "react";
import { getPersons, deletePerson } from "../services/personServices";
import { Card } from "react-bootstrap";
import { toast } from "react-toastify";
import EditPersonModal from "./editPersonModal";
import CreatePersonModal from "./createPersonModal";

const PersonList = () => {
  const [persons, setPersons] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showModalCreate, setShowModalCreate] = useState(false);
  const [showModalEdit, setShowModalEdit] = useState(false);
  const [selectedPerson, setSelectedPerson] = useState(null);

  const loadPersons = async () => {
    try {
      const data = await getPersons();
      setPersons(data);
    } catch (error) {
      console.error("Error cargando personas:", error);
    }
  };

  const handleDelete = async (personId) => {
    try {
      await deletePerson(personId);
      toast.success("Persona eliminada", {
        position: "top-right",
        autoClose: 3000,
      });
      await loadPersons();
    } catch (err) {
      console.error("Error eliminando persona:", err);
      toast.error("No se pudo eliminar la persona", {
        position: "top-right",
        autoClose: 3000,
      });
    }
  };

  useEffect(() => {
    loadPersons();
  }, []);

  return (
    <>
      <Card>
        <Card.Header className="table-primary">
          <div className="d-flex justify-content-between align-items-center">
            <h5 className="mb-0">Listado de personas activas</h5>
            <button
              className="btn btn-dark btn-sm"
              onClick={() => setShowModalCreate(true)}
            >
              Crear nueva persona
            </button>
          </div>
        </Card.Header>

        <Card.Body>
          <table className="table table-striped">
            <thead className="table-primary">
              <tr>
                <th>No.</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Edad</th>
                <th className="text-center">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {persons.length > 0 ? (
                persons.map((person, index) => (
                  <tr key={person.id_person}>
                    <td>{index + 1}</td>
                    <td>{person.name}</td>
                    <td>{person.email}</td>
                    <td>{person.age}</td>
                    <td className="text-center">
                      <button
                        className="btn btn-sm btn-warning me-2"
                        onClick={() => {
                          setSelectedPerson(person);
                          setShowModalEdit(true);
                        }}
                      >
                        Editar
                      </button>
                      <button
                        className="btn btn-sm btn-danger"
                        onClick={() => handleDelete(person.id_person)}
                      >
                        Eliminar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center">
                    No hay personas registradas
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </Card.Body>
      </Card>

      <EditPersonModal
        show={showModalEdit}
        handleClose={() => setShowModalEdit(false)}
        person={selectedPerson}
        onUpdated={loadPersons}
      />
      <CreatePersonModal
        show={showModalCreate}
        handleClose={() => setShowModalCreate(false)}
        onCreated={loadPersons}
      />
    </>
  );
};

export default PersonList;
