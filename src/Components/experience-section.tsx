export default function ExperienceSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
          <div className="bg-primary text-primary-foreground rounded-lg p-12 flex flex-col justify-center items-center text-center">
            <div className="text-6xl font-bold mb-4">25</div>
            <div className="text-xl font-semibold">
              YEARS OF
              <br />
              EXCELLENCE
            </div>
          </div>

          <div>
            <img src="/professional-developer-working.png" alt="Team member" className="rounded-lg w-full h-auto" />
          </div>

          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-foreground mb-3">Industry Expertise</h3>
              <p className="text-muted-foreground leading-relaxed">
                With over two decades of experience, we've delivered innovative solutions across diverse industries and
                markets worldwide.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground mb-3">Quality Assurance</h3>
              <p className="text-muted-foreground leading-relaxed">
                Our commitment to excellence ensures every project meets the highest standards of performance, security,
                and reliability.
              </p>
            </div>
            <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition-opacity">
              Explore Our Work
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
