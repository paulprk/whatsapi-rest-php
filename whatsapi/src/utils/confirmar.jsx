import { toast } from 'react-toastify'
import '../assets/styles/confirmar.css'

export function confirmar(mensaje, accion) {
    toast(({ closeToast }) => (
        <div className="confirmar">
            <p>{mensaje}</p>
            <div className="confirmar-botones">
                <button className="confirmar-si" onClick={() => { accion(); closeToast() }}>Si</button>
                <button className="confirmar-no" onClick={closeToast}>No</button>
            </div>
        </div>
    ), { autoClose: false, closeOnClick: false})
}