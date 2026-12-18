function Contact() {
function handleSubmit(e) {
e.preventDefault();

const form = e.target;
const name = form.name.value;
const email = form.email.value;
const subject = form.subject.value;
const message = form.message.value;

const emailBody = `Name: ${name}%0AEmail: ${email}%0A%0A${message}`;

window.location.href = `mailto:contact@promzykitchen.com?subject=${encodeURIComponent(subject)}&body=${emailBody}`;

}

return (
<main className="min-h-screen bg-[#FFFDF5]">

  {/* Hero Section */}
  <section className="bg-green-950 text-white px-6 md:px-12 py-20">
    <div className="max-w-7xl mx-auto text-center">

      <p className="text-orange-400 font-semibold uppercase tracking-widest">
        Get In Touch
      </p>

      <h1 className="text-4xl md:text-6xl font-bold mt-5">
        We'd Love to <span className="text-orange-400">Hear From You.</span>
      </h1>

      <p className="text-gray-300 max-w-2xl mx-auto mt-6 leading-relaxed">
        Have a question, suggestion or feedback?
        Send us a message. We'd be happy to hear from you.
      </p>

    </div>
  </section>

  {/* Contact Section */}
  <section className="px-6 md:px-12 py-20">

    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-14">

      {/* Contact Information */}
      <div>

        <p className="text-orange-600 font-semibold uppercase tracking-widest">
          Contact Information
        </p>

        <h2 className="text-3xl md:text-4xl font-bold text-green-950 mt-4">
          Let's Talk About Food!
        </h2>

        <p className="text-gray-600 mt-5 leading-8">
          Whether you want to recommend a restaurant, share a recipe
          or ask us a question, we're always open to hearing from you.
        </p>

        <div className="mt-10 space-y-7">

          <div className="flex items-start gap-4">
            <div className="text-2xl">📧</div>
            <div>
              <h3 className="font-bold text-green-950">Email</h3>
              <p className="text-gray-600 mt-1">
                contact@promzykitchen.com
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-2xl">🌍</div>
            <div>
              <h3 className="font-bold text-green-950">Location</h3>
              <p className="text-gray-600 mt-1">
                Connecting food lovers around the world.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="text-2xl">🍽️</div>
            <div>
              <h3 className="font-bold text-green-950">Our Platform</h3>
              <p className="text-gray-600 mt-1">
                Discover foods, recipes and restaurants worldwide.
              </p>
            </div>
          </div>

        </div>

      </div>

      {/* Contact Form */}
      <div className="bg-white p-8 md:p-10 rounded-3xl shadow-lg">

        <h2 className="text-2xl font-bold text-green-950">
          Send Us a Message
        </h2>

        <p className="text-gray-500 mt-2">
          Fill in the form below and we'll be glad to hear from you.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-6">

          <div>
            <label className="block text-green-950 font-semibold mb-2">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-green-950 font-semibold mb-2">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-green-950 font-semibold mb-2">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              placeholder="What is your message about?"
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-green-950 font-semibold mb-2">
              Message
            </label>
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message here..."
              required
              className="w-full px-5 py-4 rounded-xl border border-gray-300 outline-none focus:border-orange-500 resize-none"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-green-950 text-white py-4 rounded-xl font-semibold hover:bg-orange-500 transition duration-300"
          >
            Send Message →
          </button>

        </form>

      </div>

    </div>

  </section>

  {/* Bottom Section */}
  <section className="bg-white px-6 md:px-12 py-16 text-center">

    <div className="max-w-3xl mx-auto">

      <div className="text-5xl">❤️</div>

      <h2 className="text-2xl md:text-3xl font-bold text-green-950 mt-5">
        Food Brings Us Together.
      </h2>

      <p className="text-gray-600 mt-4 leading-relaxed">
        Thank you for being part of the Promzy Kitchen community.
        Let's continue exploring the world through food.
      </p>

    </div>

  </section>

</main>

);
}

export default Contact;