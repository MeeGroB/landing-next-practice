import Wrapper from "./layout/wrapper";
import { Button } from "./ui/button";
import { Separator } from "./ui/separator";


type Feature = {
  id: string;
  label: string;
};

type Plan = {
  id: string;
  name: string;
  price: string;
  description: string;
  features: Feature[];
  colorClass: string;
};

const PRICING_PLANS: Plan[] = [
  {
    id: "solo",
    name: "Solo",
    price: "$74",
    description: "For freelancers and solo designers",
    features: [
      { id: "solo-1", label: "One editor license" },
      { id: "solo-2", label: "Figma design system" },
      { id: "solo-3", label: "Lifetime access to future" },
    ],
    colorClass: "bg-gray-500",
  },
  {
    id: "team",
    name: "Team",
    price: "$199",
    description: "Best choice for a team of any size",
    features: [
      { id: "team-1", label: "Unlimited number of editors" },
      { id: "team-2", label: "Figma design system" },
      { id: "team-3", label: "Lifetime access to future" },
    ],
    colorClass: "bg-cyan-700",
  },
];

export default function PricingSection() {
  return (
    <section className="py-20 bg-black">
      <Wrapper>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRICING_PLANS.map((plan)=>(
            <div className={`w-full text-white items-center justify-between ${plan.colorClass} p-8`} key={plan.id}>

              <div className="flex items-center justify-between">
                <h2 className="font-open-sans font-bold text-2xl">
                  {plan.name}
                </h2>
                <h5 className="font-open-sans font-bold text-4xl">
                  {plan.price}
                </h5>
              </div>
              <p className="font-open-sans mt-4">
                {plan.description}
              </p>
              <Separator className="mt-6" />
              <p className="font-open-sans mt-4">Includes:</p>
              <ul className="mt-8 flex flex-col gap-4">
                {plan.features.map((feature)=> (
                  <li key={feature.id} className="flex items-center gap-2">
                    {feature.label}
                  </li>
                ))}
              </ul>
              <Button variant="secondary" className="mt-14 w-full">
                Purchase Module
              </Button>
            </div>
          ))}

          <p className="text-white self-end md:col-span-2 lg:col-span-1">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Qui modi fuga dignissimos accusantium itaque maiores sed possimus ab sequi, totam autem voluptatum maxime assumenda, nihil aliquam similique? Suscipit, non ad!
          </p>
        </div>
      </Wrapper>
    </section>
  )
}
