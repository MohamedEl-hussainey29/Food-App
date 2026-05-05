import noDataImg from '../../../../assets/images/noData.png'
import Modal from 'react-bootstrap/Modal';


export default function DeleteConfirmation({show,handleClose,onDelete,item,itemData}) {
  return (
    <>
      <Modal show={show} onHide={handleClose} centered>
        <div className="d-flex justify-content-end">
          <button className="btn btn-outline-danger rounded-circle fw-bold m-3" onClick={handleClose}>X</button>
        </div>
        <Modal.Body>
          <div className="text-center">
            <img src={noDataImg} alt="noData" />
            <h3 className='my-2' style={{color:'rgba(73, 73, 73, 1)'}}>Delete this {item}!</h3>
            <p style={{color:'rgba(73, 73, 73, 0.6)'}}>are you sure you want to delete {itemData?.name || itemData?.userName} ? if you are sure just click on delete it</p>
          </div>
        </Modal.Body>
        <Modal.Footer>
          <button  className="btn btn-outline-danger fw-bold" onClick={()=>onDelete(itemData?.id)}>
            Delete this item
          </button>
        </Modal.Footer>
      </Modal>
    </>
  )
}
