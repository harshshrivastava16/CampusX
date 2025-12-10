import React, { useState } from 'react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs'
import { Badge } from '../components/ui/badge'

const RedemptionCenterPage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const merchandise = [
    { id: 1, name: 'CampusConnect T-Shirt', points: 1000, image: '...' },
    { id: 2, name: 'CampusConnect Hoodie', points: 2500, image: '...' },
    { id: 3, name: 'CampusConnect Water Bottle', points: 500, image: '...' },
  ]

  const discounts = [
    { id: 4, name: 'Campus Store Discount', points: 500, discount: '10% off', image: '...' },
    { id: 5, name: 'Cafeteria Discount', points: 200, discount: '5% off', image: '...' },
    { id: 6, name: 'Bookstore Discount', points: 1000, discount: '15% off', image: '...' },
  ]

  const experiences = [
    { id: 7, name: 'Meet-and-Greet with Professor Davis', points: 5000, image: '...' },
    { id: 8, name: 'VIP Access to College Events', points: 3000, image: '...' },
    { id: 9, name: 'Campus Tour with the President', points: 10000, image: '...' },
  ]

  const filterRewards = (list) => 
    list.filter(reward =>
      reward.name.toLowerCase().includes(searchQuery.toLowerCase())
    )

  return (
    <div className="container mx-auto px-4 py-12 bg-sand-fade">
      <div className="mb-12 text-center">
        <h1 className="text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">Redemption Center</h1>
        <p className="mt-4 text-lg text-slate-600">Browse and redeem your points for exclusive rewards!</p>
        <div className="mt-6 max-w-md mx-auto">
          <Input
            placeholder="Search rewards..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-gray-200 bg-white py-2 px-4 text-sm placeholder-gray-400 focus:border-primary focus:ring-primary"
          />
        </div>
      </div>

      <Tabs defaultValue="merchandise">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="merchandise">Merchandise</TabsTrigger>
          <TabsTrigger value="discounts">Discounts</TabsTrigger>
          <TabsTrigger value="experiences">Experiences</TabsTrigger>
        </TabsList>

        {/* Merchandise Tab */}
        <TabsContent value="merchandise">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filterRewards(merchandise).map(item => (
              <div key={item.id} className="group bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:scale-105 transition-transform">
                <img src={item.image} alt={item.name} className="h-48 w-full object-cover object-center" />
                <div className="p-4">
                  <h3 className="text-sm font-medium text-slate-900 dark:text-slate-200">{item.name}</h3>
                  <p className="text-sm font-semibold text-primary mt-2">{item.points} points</p>
                  <Button className="mt-2 w-full rounded-md bg-primary/10 py-2 text-sm font-semibold text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 transition-colors">
                    Redeem
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Discounts Tab */}
        <TabsContent value="discounts">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filterRewards(discounts).map(item => (
              <div key={item.id} className="group bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:scale-105 transition-transform">
                <img src={item.image} alt={item.name} className="h-48 w-full object-cover object-center" />
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-medium text-slate-900 dark:text-slate-200">{item.name}</h3>
                    <Badge className="bg-green-100 text-green-800">Discount</Badge>
                  </div>
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.discount}</p>
                  <p className="text-sm font-semibold text-primary mt-2">{item.points} points</p>
                  <Button className="mt-2 w-full rounded-md bg-primary/10 py-2 text-sm font-semibold text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 transition-colors">
                    Redeem
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* Experiences Tab */}
        <TabsContent value="experiences">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filterRewards(experiences).map(item => (
              <div key={item.id} className="group bg-slate-200 dark:bg-slate-800 rounded-lg overflow-hidden shadow-sm hover:scale-105 transition-transform">
                <img src={item.image} alt={item.name} className="h-48 w-full object-cover object-center" />
                <div className="p-4">
                  <div className="flex justify-between items-center">
                    <h3 className="text-sm font-medium text-slate-900 dark:text-slate-200">{item.name}</h3>
                    <Badge className="bg-purple-100 text-purple-800">Experience</Badge>
                  </div>
                  <p className="text-sm font-semibold text-primary mt-2">{item.points} points</p>
                  <Button className="mt-2 w-full rounded-md bg-primary/10 py-2 text-sm font-semibold text-primary hover:bg-primary/20 dark:bg-primary/20 dark:hover:bg-primary/30 transition-colors">
                    Redeem
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}

export default RedemptionCenterPage
