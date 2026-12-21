import { createPortal } from 'react-dom'
import { useRef, useEffect } from 'react'

function Modal({ children, onClose }) {
    const dialogRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current
        dialog.showModal()
        return () => dialog.close()
    }, [])

    return createPortal(
        <dialog ref={dialogRef} onCancel={onClose}>
            { children }
        </dialog>,
        document.getElementById('modal-root')
    )
}

export default Modal