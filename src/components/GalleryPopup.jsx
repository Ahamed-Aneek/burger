export default function GalleryPopup() {
  return (
    <div id="galPop">
      <div className="gpbox">
        <button className="gpclose" id="gpClose"><i className="fas fa-times"></i></button>
        <img id="gpImg" alt="" />
        <div className="gpcap">
          <h5 id="gpTitle">Gallery</h5>
          <p id="gpDesc"></p>
        </div>
        <div className="gpnav">
          <button id="gpPrev"><i className="fas fa-chevron-left me-1"></i>Prev</button>
          <button id="gpNext">Next <i className="fas fa-chevron-right ms-1"></i></button>
        </div>
      </div>
    </div>
  )
}
