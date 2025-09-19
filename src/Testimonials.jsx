 import { testimonialsData ,assets} from "./assets/assets"

function Testimonials() {
  return (
    <div className="container mx-auto py-10 lg:px-32 w-full overflow-hidden" id="Testimonials">
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">Customer <span className="underline underline-offset-4  decoration-1 font-light">Testimonials</span></h1>
      <p className="text-gray-500 mb-12 text-center max-w-80 mx-auto">Real Stories From Those who Found Home with Us</p>

      <div className="flex flex-wrap justify-center gap-8">
        {testimonialsData.map((testimonial, Index)=>(
            <div key={Index} className="max-w-[340px] border shadow-lg rounded px-8  py-12 text-center">
             <img src={testimonial.image} alt={testimonial.alt} />
             <h2 className="text-xl text-gray-700 font-medium">{testimonial.name}</h2>
             <p className="text-gray-500 mb-4 text-sm">{testimonial.title}</p>
             <div className="flex justify-center gap-1 text-red-500 mb-4">
             { Array.from({length:testimonial.rating},(item,Index)=>(
              <img src={assets.star_icon} key={Index} alt="" />
             ))}
              </div>
              <p className="text-gray-600">{testimonial.text}</p>
            </div>
        ))
        }
      </div>
    </div>
  )
}

export default Testimonials
