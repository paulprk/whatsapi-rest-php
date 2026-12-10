import '../assets/styles/FooterComponent.css'

function FooterComponent() {
    const anio = new Date().getFullYear()

    return (
        <footer className="footer">
            <p>Paul Falcon y Matias Lissalde — {anio}</p>
        </footer>
    )
}

export default FooterComponent