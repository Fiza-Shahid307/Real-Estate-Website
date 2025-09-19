import React from 'react'

function Contact() {
  return (
    <div className="text-center p-6 py-20 lg:px-32 w-full overflow-hidden" id="Contact">
      <h1 className="text-2xl sm:text-4xl font-bold mb-2 text-center">Contact <span className="underline underline-offset-4  decoration-1 font-light">With Us</span></h1>
      <p className="text-gray-500 mb-12 text-center max-w-80 mx-auto">Let's Make a Move?Let's Build Your Future Together</p>

<form className="max-w-2xl mx-auto text-gray-auto pt-8">
    <div className="flex flex-wrap">
        <div className="w-full md:w-1/2 text-left ">
            Your Name
            <input className="w-full border border-gray-100 rounded py-3 px-4 mt-2" type="text" name="Name" placeholder="Enter Name" required />
        </div>
        <div className="w-full md:w-1/2 text-left md:pl-4">
            Your Email
            <input className="w-full border border-gray-100 rounded py-3 px-4 mt-2" type="email" name="email" placeholder="Enter Email" required />
        </div>
    </div>
    <div className="my-6 text-left">
       Message 
       <textarea name="Message" placeholder='Message' required className="px-4 py-3 mt-2 w-full h-48 border border-gray-300 rounded resize-none"></textarea>
    </div>
    <button className="bg-blue-600 px-12 py-2 rounded text-white mb-10">Send Message</button>
</form>
    </div>
  )
}

export default Contact
