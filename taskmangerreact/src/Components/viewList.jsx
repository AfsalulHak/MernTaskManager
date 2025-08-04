import React, { useEffect, useState } from 'react';
import { Button, Table, Modal } from 'react-bootstrap';
import { ToastContainer, toast } from 'react-toastify';
import { deleteTask, getATask, getTasks, updateTask } from '../services/allAPI';
import Edit from './Edit';
import 'react-toastify/dist/ReactToastify.css';
updateTask

function ViewList({ add }) {
  const [searchkey, setsearchkey] = useState("");
  const [ids, setids] = useState('');
  const [edi, setedi] = useState('');
  const [show, setShow] = useState(false);
  const [shows, setShows] = useState(false);
  const [view, setview] = useState({});
  const [del, setdel] = useState('');
  const [statusChanged, setStatusChanged] = useState(false);
  const [taskdata, settaskdata] = useState([]);

  const handleClosee = () => setShows(false);
  const handleShows = (id) => { setShows(true); setids(id); };
  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

  useEffect(() => {
    const fetchData = async () => {
      const token = sessionStorage.getItem('token');
      if (token) {
        const reqHeader = { "Authorization": `Bearer ${token}` };
        const result = await getTasks(searchkey, reqHeader);
        if (result.status === 200) settaskdata(result.data);
      }
    };
    fetchData();
  }, [del, edi, add, searchkey, statusChanged]);

  const handleDelete = async (id) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      const result = await deleteTask(id, reqHeader);
      if (result.status === 200) {
        handleClosee();
        setdel(result);
        toast.success("Task deleted successfully!");
      } else {
        toast.error("Failed to delete task.");
      }
    }
  };

  const handleView = async (id) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      const result = await getATask(id, reqHeader);
      if (result.status === 200) {
        setview(result.data);
        handleShow();
      }
    }
  };

  const handleToggleComplete = async (task) => {
    const token = sessionStorage.getItem('token');
    if (token) {
      const reqHeader = { "Authorization": `Bearer ${token}` };
      const body = { completed: !task.completed };
      const result = await updateTask(task._id, body, reqHeader);
      if (result.status === 200) {
        toast.success(`Task "${task.taskName}" status updated!`);
        setStatusChanged(prev => !prev);
      } else {
        toast.error("Failed to update task status.");
      }
    }
  };

  return (
    <div>
      <div className='d-flex justify-content-between align-items-center'>
        <h3 className='text-center'>Task <span className='text-danger'>List</span></h3>
        <input onChange={(e) => setsearchkey(e.target.value)} className='form-control w-50 my-3' type="text" placeholder='Search Task Name' />
      </div>
      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th className='text-center'>#</th>
            <th className='text-center'>Task Name</th>
            <th className='text-center'>Status</th>
            <th className='text-center'>Created Date</th>
            <th className='text-center'>Task Completed</th>
            <th className='text-center'>Details</th>
            <th className='text-center'>Edit</th>
            <th className='text-center'>Delete</th>
          </tr>
        </thead>
        <tbody>
          {taskdata?.length > 0 ? taskdata.map((e, i) => (
            <tr key={e._id}>
              <td className='text-center'>{i + 1}</td>
              <td className='text-center'>{e.taskName}</td>
              <td className={`text-center fw-bold ${e.completed ? 'text-success' : 'text-warning'}`}>
                {e.completed ? 'Completed' : 'Pending'}
              </td>
              <td className='text-center'>{new Date(e.createdAt).toLocaleDateString()}</td>
              <td className='text-center'>
                <Button onClick={() => handleToggleComplete(e)} className={e.completed ? 'btn-secondary' : 'btn-success'}>
                  {e.completed ? 'Mark as Pending' : 'Mark as Complete'}
                </Button>
              </td>
              <td className='text-center'>
                <Button onClick={() => handleView(e._id)} className='btn-primary'>View</Button>
              </td>
              <td className='text-center'><Edit setedi={setedi} e={e} /></td>
              <td className='text-center'>
                <Button onClick={() => handleShows(e._id)} className='btn-danger'>Delete</Button>
              </td>
            </tr>
          )) : (
            <tr>
              <td colSpan="8" className='text-center text-danger'>No tasks found. Please add a new task!</td>
            </tr>
          )}
        </tbody>
      </Table>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>{view.taskName}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ overflowX: "auto" }}>
          <p><strong>Status:</strong> <span className={view.completed ? 'text-success' : 'text-warning'}>{view.completed ? 'Completed' : 'Pending'}</span></p>
          <hr />
          <p><strong>Description:</strong> {view.description}</p>
          <p><strong>Created On:</strong> {new Date(view.createdAt).toLocaleString()}</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>Close</Button>
        </Modal.Footer>
      </Modal>

      <Modal show={shows} onHide={handleClosee}>
        <Modal.Header closeButton>
          <Modal.Title>Are you sure you want to delete this task?</Modal.Title>
        </Modal.Header>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClosee}>Close</Button>
          <Button className='btn-danger' onClick={() => handleDelete(ids)}>Delete</Button>
        </Modal.Footer>
      </Modal>

      <ToastContainer position='top-center' theme='colored' autoClose={3000} />
    </div>
  );
}

export default ViewList;
