"use client";

import { Badge } from "@/components/base/badges/badges";

interface Car {
    title: string;
    category: string;
    mileage: number | null;
    price: string;
    location: string;
    ref: string;
}

const allCars: Car[] = [
    // Page 1
    { title: "2005 Mini Hatch Cooper", category: "N", mileage: 75017, price: "£100", location: "Teesside", ref: "26 / 4187065A" },
    { title: "2014 Peugeot 208", category: "N", mileage: 87057, price: "£100", location: "Northumberland", ref: "110 / dd359" },
    // Page 2
    { title: "2009 Peugeot 207 Urban", category: "N", mileage: 32824, price: "£120", location: "Southampton (Silverlake)", ref: "26 / 4198741" },
    { title: "2008 Ford Focus Style", category: "N", mileage: 95731, price: "£120", location: "Winsford", ref: "26 / 4199993" },
    { title: "2008 Ford Fiesta Zetec Climate", category: "N", mileage: 46670, price: "£120", location: "Doncaster Church Lane", ref: "26 / 4182195A" },
    // Page 3
    { title: "2010 Vauxhall Corsa Energy", category: "N", mileage: 74649, price: "£120", location: "Doncaster Church Lane", ref: "26 / 4197025" },
    { title: "2007 Honda Jazz DSI S", category: "N", mileage: 65700, price: "£120", location: "Gloucester", ref: "26 / 4199841" },
    { title: "2007 Honda Jazz DSI SE", category: "N", mileage: 80413, price: "£130", location: "Southampton (Silverlake)", ref: "26 / 4195709" },
    // Page 4
    { title: "2014 Citroen DS3 E-HDI Dstyle Plus", category: "N", mileage: 93538, price: "£130", location: "Banbury", ref: "26 / 4200846" },
    { title: "2009 Vauxhall Corsa Active", category: "N", mileage: 86580, price: "£140", location: "Doncaster Church Lane", ref: "26 / 4197569" },
    // Page 5
    { title: "2011 Suzuki Alto SZ2", category: "N", mileage: 83009, price: "£140", location: "Bury St Edmunds", ref: "26 / 4200524" },
    { title: "2009 Suzuki Swift GLX", category: "N", mileage: 91126, price: "£140", location: "Gloucester", ref: "26 / 4199449" },
    { title: "2009 Kia Magentis LS", category: "N", mileage: 78203, price: "£140", location: "Bury St Edmunds", ref: "26 / 4200370" },
    { title: "2012 Renault Clio Dynamique TomTom", category: "N", mileage: 78266, price: "£140", location: "Teesside", ref: "26 / 4200295" },
];

function formatMileage(mileage: number | null): string {
    if (mileage === null) return "N/A";
    return mileage.toLocaleString();
}

export default function CarsPage() {
    const sorted = [...allCars].sort((a, b) => (a.mileage ?? Infinity) - (b.mileage ?? Infinity));

    return (
        <div className="min-h-dvh bg-primary px-4 py-8 md:px-8">
            <div className="mx-auto max-w-5xl">
                <div className="mb-6">
                    <h1 className="text-display-xs font-semibold text-primary">
                        Cat N Cars — Under 100k Miles
                    </h1>
                    <p className="mt-1 text-md text-tertiary">
                        {sorted.length} vehicles found from IAA UK Auctions (pages 1–5), sorted by lowest mileage
                    </p>
                </div>

                <div className="overflow-hidden rounded-xl shadow-xs ring-1 ring-secondary">
                    <table className="w-full">
                        <thead>
                            <tr className="border-b border-secondary bg-secondary">
                                <th className="px-6 py-3 text-left text-xs font-medium text-tertiary">Vehicle</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-tertiary">Category</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-tertiary">Mileage</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-tertiary">Price</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-tertiary">Location</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-tertiary">Ref</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-secondary bg-primary">
                            {sorted.map((car) => (
                                <tr key={car.ref} className="transition duration-100 ease-linear hover:bg-secondary">
                                    <td className="px-6 py-4 text-sm font-medium text-primary">{car.title}</td>
                                    <td className="px-6 py-4">
                                        <Badge color="warning" size="sm">Cat {car.category}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-right text-sm text-secondary tabular-nums">
                                        {formatMileage(car.mileage)}
                                    </td>
                                    <td className="px-6 py-4 text-sm font-medium text-success-primary">{car.price}</td>
                                    <td className="px-6 py-4 text-sm text-tertiary">{car.location}</td>
                                    <td className="px-6 py-4 text-sm text-tertiary">{car.ref}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
