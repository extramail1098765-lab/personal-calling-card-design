export function CallingCard() {
  return (
    <main className="card" aria-label="Stephanie Jim calling card">
      <div className="card-top">
        <p className="label">Personal calling card</p>
        <div>
          <h1 className="font-serif">Stephanie Jim</h1>
          <p className="role">Student / Marketing</p>
        </div>
      </div>
      <div className="details">
        <section className="group" aria-labelledby="about-label">
          <h2 id="about-label">A little more</h2>
          <p>Post University</p>
          <p className="social">
            <a href="https://www.instagram.com/Stefffawn90/" target="_blank" rel="noopener noreferrer">Instagram: @Stefffawn90</a>
            <a href="https://www.facebook.com/Fawn1990" target="_blank" rel="noopener noreferrer">Facebook: @Fawn1990</a>
          </p>
        </section>
        <section className="group" aria-labelledby="contact-label">
          <h2 id="contact-label">Get in touch</h2>
          <p><a href="mailto:Stephanie.jim@students.post.edu">Stephanie.jim@students.post.edu</a></p>
        </section>
      </div>
    </main>
  )
}
