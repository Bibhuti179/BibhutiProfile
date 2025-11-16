export default function Contact() {
  const personalDetails = [
    { label: "Date of Birth", value: "08/08/2003" },
    { label: "Gender", value: "Male" },
    { label: "Father's Name", value: "Mr. Ashok Kumar Pradhan" },
    { label: "Address", value: "Patharapunji, Erendra, Ganjam, Odisha" },
    { label: "Alternate Phone", value: "8789176461" },
    { label: "Languages Known", value: "English, Hindi, Odia" },
    { label: "Interests & Hobbies", value: "Travelling, Reading Books" },
  ];

  return (
    <section
      id="contact"
      className="min-h-screen bg-white dark:bg-gray-950 text-black dark:text-white px-6 py-20 transition-all duration-300"
    >
      <h2 className="text-4xl font-bold text-center mb-12">
        📞 Contact & Personal Details
      </h2>

      <div className="max-w-3xl mx-auto bg-gray-100 dark:bg-gray-900 p-8 rounded-2xl shadow-lg border border-gray-300 dark:border-gray-700">
        <h3 className="text-2xl font-semibold mb-6 text-center">
          🧑 Personal Information
        </h3>

        <div className="space-y-4">
          {personalDetails.map((item, index) => (
            <div
              key={index}
              className="flex flex-col md:flex-row md:justify-between md:items-center 
              bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700"
            >
              <p className="font-medium text-gray-700 dark:text-gray-300">
                {item.label}
              </p>
              <p className="text-gray-900 dark:text-gray-100">{item.value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
