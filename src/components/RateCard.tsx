import PricingCard from "./PricingCard";

const RateCard = () => {
  const plans = [
    {
      name: "STARTUP PLAN",
      price: "GH¢2,500",
      features: [
        "4 Pages",
        "Mobile Friendly",
        "Standard Designs",
        "Email Setup",
      ],
      renewalPrice: "GH¢700",
      managementFee: "GH¢200",
    },
    {
      name: "ECONOMIC PLAN",
      price: "GH¢3,500",
      features: [
        "6 Pages",
        "Mobile Friendly",
        "Premium Designs",
        "Email Setup",
      ],
      renewalPrice: "GH¢800",
      managementFee: "GH¢200",
      popular: true,
    },
    {
      name: "BUSINESS / ECOMMERCE PLAN",
      price: "GH¢4,500",
      features: [
        "8 Pages",
        "Mobile Friendly",
        "Premium Designs",
        "Email Setup",
      ],
      renewalPrice: "GH¢1,000",
      managementFee: "GH¢200",
    },
  ];

  return (
    <section id="rate-card" className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 md:mb-16 animate-fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
              Rate <span className="text-primary">Card</span>
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Choose the perfect plan for your business needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
            {plans.map((plan, index) => (
              <div key={plan.name} style={{ animationDelay: `${index * 0.1}s` }}>
                <PricingCard {...plan} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default RateCard;
