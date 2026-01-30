import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { Button } from "@/components/ui/button"

// This is a mock function to fetch seller data
// In a real application, you would fetch this data from an API
const getSellerData = (id: string) => {
  return {
    id,
    name: `Seller ${id}`,
    description: `This is the description for seller ${id}.`,
    joinDate: '2023-01-01',
    totalSales: 1000,
    rating: 4.5
  }
}

export default function SellerPage({ params }: { params: { id: string } }) {
  const seller = getSellerData(params.id)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex justify-between items-center">
            <Link href="/">
              <Button variant="ghost" className="text-[#0cb1d8] hover:text-[#0a9fc2] transition-colors duration-300">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Store
              </Button>
            </Link>
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#0cb1d8] to-[#0a9fc2]">
              Seller Profile
            </h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-3xl font-bold mb-4">{seller.name}</h2>
          <p className="text-gray-600 mb-4">{seller.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-lg font-semibold">{seller.totalSales}</p>
              <p className="text-sm text-gray-500">Total Sales</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-lg font-semibold">{seller.rating.toFixed(1)}</p>
              <p className="text-sm text-gray-500">Rating</p>
            </div>
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-lg font-semibold">{seller.joinDate}</p>
              <p className="text-sm text-gray-500">Join Date</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
