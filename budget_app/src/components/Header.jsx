import {useState} from 'react'
import { usePopper } from 'react-popper';
import { TbLogout } from 'react-icons/tb';
import { RiAddBoxFill } from 'react-icons/ri';import { useStateStore } from '../store/globaleState';
import { FaCalendarAlt } from 'react-icons/fa';
export default function Header() {
  const [referenceElement, setReferenceElement] = useState(null);
  const [popperElement, setPopperElement] = useState(null)
  const { styles, attributes } = usePopper(referenceElement, popperElement, {
    placement: 'bottom-end',
    modifiers: [
      {
        name: 'offset',
        options: {
          offset: [0, 8], // This adds 8px margin from the reference element
        },
      },
      {
        name: 'preventOverflow',
        options: {
          padding: 8, // Adds padding from viewport edges
        },
      },
    ],
  });
  const  {setOpen} = useStateStore()
  const [open,setopen] = useState(false)
    
    const onClick = ()=>{
      setopen(!open)
    }
    function setclose(){
      setopen(false)
    }
  // console.log("what is this" , setOpen)
  return (
    <div className='flex flex-row-reverse gap-3'>
          <div className='icon'>
              <TbLogout size="100%"/>
          </div>
          <div className='icon'>
              <RiAddBoxFill size="100%" onClick={setOpen}/>
          </div>
          {/* <div className=' relative icon' ref={setReferenceElement}>
                <FaCalendarAlt onClick={onClick} size="100%"  />
            <div ref={setPopperElement} style={{...styles.popper ,zIndex: 9999}} placement="bottom-start" {...attributes.popper} >
                  {open && <Datepicker  setclose={setclose} />}
            </div>
            
          </div> */}
      </div>
  )
}
