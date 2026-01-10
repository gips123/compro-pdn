export default function FAQSection() {
  const faqs = [
    {
      q: "Apakah ada biaya tersembunyi?",
      a: "Tidak ada biaya tersembunyi. Semua biaya sudah transparan sesuai dengan paket yang dipilih. Yang Anda bayar hanya setup fee (jika ada) dan transaction fee per transaksi."
    },
    {
      q: "Bagaimana sistem pembayaran transaction fee?",
      a: "Transaction fee dipotong otomatis dari setiap transaksi yang berhasil. Misalnya untuk paket Starter (2.9% + Rp 2.000), jika ada transaksi Rp 100.000, maka fee yang dipotong adalah Rp 4.900."
    },
    {
      q: "Apakah bisa upgrade atau downgrade paket?",
      a: "Bisa! Anda bisa upgrade atau downgrade paket kapan saja sesuai dengan kebutuhan bisnis. Hubungi tim support kami untuk proses perubahan paket."
    },
    {
      q: "Kapan settlement dana dilakukan?",
      a: "Settlement dilakukan secara otomatis setiap hari kerja (H+1). Untuk paket Enterprise, kami bisa diskusikan schedule settlement yang sesuai dengan kebutuhan Anda."
    },
    {
      q: "Apakah ada minimum transaksi per bulan?",
      a: "Untuk paket Starter dan Business tidak ada minimum transaksi. Anda bayar sesuai dengan transaksi yang terjadi. Untuk Enterprise, kita bisa diskusikan lebih lanjut."
    },
    {
      q: "Bagaimana cara pembayaran untuk subscription?",
      a: "Pembayaran subscription bulanan bisa dilakukan melalui transfer bank atau auto-debit. Kami akan mengirimkan invoice setiap bulannya."
    },
  ];

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pertanyaan yang Sering Ditanyakan
          </h2>
          <p className="text-gray-600">
            Punya pertanyaan lain? Hubungi tim support kami
          </p>
        </div>

        <div className="space-y-6">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-white border border-gray-200 rounded-xl p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-3">
                {faq.q}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

