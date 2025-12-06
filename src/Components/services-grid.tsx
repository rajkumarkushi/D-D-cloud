import { Smartphone, Lightbulb, Monitor, Settings } from "lucide-react"

const services = [
  {
    id: 1,
    title: "Mobile App Development",
    description: "and Maintenance Support",
    icon: Smartphone,
  },
  {
    id: 2,
    title: "Custom Software Development",
    description: "and Maintenance Support",
    icon: Lightbulb,
  },
  {
    id: 3,
    title: "Website Design and Development",
    description: "Zend, Python, Laravel, Sqlite, Elastic search, Mongodb",
    icon: Monitor,
  },
  {
    id: 4,
    title: "DevOps services",
    description: "Performance monitoring",
    icon: Settings,
  },
]

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">Our Services</h2>
          <p className="text-lg text-muted-foreground">Comprehensive solutions tailored to your business needs</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
          {services.map((service) => {
            const IconComponent = service.icon
            return (
              <div
                key={service.id}
                className="bg-card rounded-lg p-8 shadow-sm hover:shadow-md transition-shadow border border-border"
              >
                <div className="flex gap-6">
                  <div className="flex-shrink-0">
                    <div className="flex items-center justify-center h-16 w-16 rounded-lg bg-secondary">
                      <IconComponent className="h-8 w-8 text-secondary-foreground" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-foreground mb-2">{service.title}</h3>
                    <p className="text-sm text-muted-foreground">{service.description}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
