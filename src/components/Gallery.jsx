import img1 from '../assets/images/img1.jpeg';
import img2 from '../assets/images/img2.jpeg';
import img3 from '../assets/images/img3.jpeg';
import img4 from '../assets/images/img4.jpeg';
import img5 from '../assets/images/img5.jpeg';
import img6 from '../assets/images/img6.jpeg';
import img7 from '../assets/images/img7.jpeg';
import img8 from '../assets/images/img8.jpeg';
import img9 from '../assets/images/img9.jpeg';
import img10 from '../assets/images/img10.jpeg';

export function Gallery() {
  return (
    <section id="gallery" className="gallery-section">
      <div className="container">
        <h1>Mes œuvres</h1>
        <div className="gallery">
            <div className="gallery-item">
                <img src={img1} alt="Œuvre 1" />
            </div>
            <div className="gallery-item">
                <img src={img2} alt="Œuvre 2" />
            </div>
            <div className="gallery-item">
                <img src={img3} alt="Œuvre 3" />
            </div>
            <div className="gallery-item">
                <img src={img4} alt="Œuvre 4" />
            </div>
            <div className="gallery-item">
                <img src={img5} alt="Œuvre 5" />
            </div>
            <div className="gallery-item">
                <img src={img6} alt="Œuvre 6" />
            </div>
            <div className="gallery-item">
                <img src={img7} alt="Œuvre 7" />
            </div>
            <div className="gallery-item">
                <img src={img8} alt="Œuvre 8" />
            </div>
            <div className="gallery-item">
                <img src={img9} alt="Œuvre 9" />
            </div>
            <div className="gallery-item">
                <img src={img10} alt="Œuvre 10" />
            </div>
          
          
        </div>

      </div>
      <br>
      </br>
      <br>
      </br>
    </section>
  );
}
