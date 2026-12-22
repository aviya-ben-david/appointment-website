import './Carousel.css'
import page1 from '../assets/CarouselImages/page1.jpg'
import page2 from '../assets/CarouselImages/page2.jpg'
import page3 from '../assets/CarouselImages/page3.jpg'

const images = [
    { src: page1, alt: 'לק אדום בצורת שקד עם עיטור עלים' },
    { src: page2, alt: 'לק לבן פנינה בצורת שקד' },
    { src: page3, alt: 'לק ירוק כהה בצורה מרובעת' },
]

function Carousel() {
    return (
        <div className="carousel">
            {images.map((image) => (
                <img key={image.src} src={image.src} alt={image.alt} />
            ))}
        </div>
    )
}

export default Carousel
