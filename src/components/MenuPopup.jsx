export default function MenuPopup() {
  return (
    <div id="menuPop">
      <div className="mpbox">
        <button className="mpclose" id="mpClose"><i className="fas fa-times"></i></button>
        <div className="mpimg"><img id="mpImg" alt="" /></div>
        <div className="mpbody">
          <div id="mpCat"></div>
          <div id="mpTitle"></div>
          <div id="mpStars"></div>
          <div id="mpDesc"></div>
          <div id="mpPrice"></div>
          <div className="mpmeta" id="mpMeta"></div>
          <div className="mpqty">
            <button className="mpqbtn" id="mpMinus">-</button>
            <span className="mpqnum" id="mpQnum">1</span>
            <button className="mpqbtn" id="mpPlus">+</button>
            <span style={{ fontSize: '.82rem', color: '#aaa', marginLeft: '9px' }}>portion</span>
          </div>
          <div className="mptags" id="mpTags"></div>
          <button className="mpaddcart" id="mpAddCart"><i className="fas fa-shopping-cart"></i>Add to Cart</button>
        </div>
      </div>
    </div>
  )
}
