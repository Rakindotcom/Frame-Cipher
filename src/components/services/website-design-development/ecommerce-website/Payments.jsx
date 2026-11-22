import { CreditCard, Globe, Banknote, Truck, MapPin, ShieldCheck } from 'lucide-react'

const paymentFeatures = [
  {
    title: 'Local Payment Methods',
    icon: Banknote,
    desc: 'For Bangladeshi merchants, we can configure supported payment methods such as bKash, Nagad, SSLCommerz, cards, and other available options based on the selected platform and gateway.',
  },
  {
    title: 'International Payments',
    icon: Globe,
    desc: 'For stores targeting international customers, we can integrate suitable payment gateways based on the target market, platform, currency requirements, and gateway availability.',
  },
  {
    title: 'Cash on Delivery',
    icon: CreditCard,
    desc: 'COD workflows can be configured where required, including order status, payment status, delivery information, and other agreed store requirements.',
  },
  {
    title: 'Courier & Delivery Integration',
    icon: Truck,
    desc: 'Where supported, we can connect ecommerce stores with courier or delivery platforms to help manage shipping information, delivery status, and fulfillment workflows.',
  },
  {
    title: 'Shipping Rules & Delivery Zones',
    icon: MapPin,
    desc: 'Configure shipping charges, delivery areas, shipping methods, and other rules based on products, locations, order values, or business requirements.',
  },
  {
    title: 'Payment & Order Verification',
    icon: ShieldCheck,
    desc: 'Payment status and order information can be connected to your store workflow so your team can process confirmed orders more efficiently.',
  },
]

export default function Payments() {
  return (
    <section className="relative border-t border-white/[0.08] bg-[#09090B] py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 md:px-8">
        {/* Section Header */}
        <div className="mb-14 max-w-3xl space-y-4">
          <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium leading-[0.96] tracking-tight text-white">
            Payments, Checkout &amp; Delivery Integration.
          </h2>

          <p className="text-base text-zinc-300 sm:text-lg font-normal leading-relaxed">
            Getting a customer to the checkout page is only part of ecommerce. The payment and delivery process also needs to work reliably from purchase to fulfillment.
          </p>
        </div>

        {/* Nuxt Modality B: 3-Column Module Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {paymentFeatures.map((item, index) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-[#121214] p-7 sm:p-8 transition-all duration-300 hover:border-white/[0.16] hover:bg-[#18181B] before:absolute before:inset-x-0 before:top-0 before:h-px before:bg-gradient-to-r before:from-transparent before:via-purple-600/40 before:to-transparent"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <Icon
                      className="h-7 w-7 text-purple-600 transition-transform duration-300 group-hover:scale-110"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <span className="font-mono text-xs text-zinc-500 tabular-nums">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 font-heading text-lg sm:text-xl font-semibold tracking-tight text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-300 font-normal">
                    {item.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
