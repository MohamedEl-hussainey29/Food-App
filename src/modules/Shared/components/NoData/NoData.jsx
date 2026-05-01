import noDataImg from '../../../../assets/images/noData.png'
export default function NoData() {
  return (
    <>
    <div className='text-center mt-4'>
      <img src={noDataImg} alt="noData" />
      <h3 className='my-2' style={{color:'rgba(73, 73, 73, 1)'}}>No Data!</h3>
      <p style={{color:'rgba(73, 73, 73, 0.6)'}}>are you sure you want to delete this item ? if you are sure just click on delete it</p>
    </div>
    </>
  )
}
