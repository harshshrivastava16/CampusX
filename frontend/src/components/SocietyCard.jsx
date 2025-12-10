import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from './ui/card'
import { Button } from './ui/button'
import { Badge } from './ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'
import { Users, MapPin, Star, ExternalLink, CheckCircle2 } from 'lucide-react'
import React from 'react'

const SocietyCard = ({ society, showActions = true }) => {
  const getCategoryColor = (category) => {
    const colors = {
      Academic: 'bg-teal-100 text-teal-800',
      Cultural: 'bg-purple-100 text-purple-800',
      Sports: 'bg-green-100 text-green-800',
      Technical: 'bg-amber-100 text-amber-800',
      Social: 'bg-emerald-100 text-emerald-800',
      Volunteer: 'bg-teal-100 text-teal-800',
    }
    return colors[category] || 'bg-gray-100 text-gray-800'
  }

  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 hover:scale-[1.02]">
      {/* Banner + Avatar */}
      <CardHeader className="p-0 relative">
        <div className="relative overflow-hidden rounded-t-lg">
          <img
            src={society.banner || '/placeholder-banner.jpg'}
            alt={society.name || 'Society banner'}
            className="w-full h-32 object-cover transition-transform duration-300 hover:scale-105"
          />
        </div>
        <div className="absolute -bottom-6 left-4">
          <Avatar className="h-14 w-14 border-4 border-white shadow-md">
            <AvatarImage src={society.logo} alt={society.name} />
            <AvatarFallback className="bg-primary text-white text-lg">
              {society.name.charAt(0)}
            </AvatarFallback>
          </Avatar>
        </div>
      </CardHeader>

      {/* Main Content */}
      <CardContent className="p-4 pt-8">
        <div className="space-y-3">
          {/* Name + Badges */}
          <div>
            <h3 className="font-semibold text-lg mb-1 line-clamp-1">
              <Link to={`/societies/${society.id}`} className="hover:text-primary transition-colors">
                {society.name}
              </Link>
            </h3>
            <div className="flex items-center gap-2 mb-2">
              <Badge className={getCategoryColor(society.category)}>
                {society.category}
              </Badge>
              {society.isVerified && (
                <Badge variant="secondary" className="flex items-center gap-1">
                  <CheckCircle2 className="h-3.5 w-3.5 text-green-500" /> Verified
                </Badge>
              )}
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-600 text-sm line-clamp-2">
            {society.description || 'No description available.'}
          </p>

          {/* Stats */}
          <div className="space-y-2 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4" />
              <span>{society.memberCount} members</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              <span>{society.location}</span>
            </div>
            {society.rating && (
              <div className="flex items-center gap-1">
                <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                <span className="font-medium">{society.rating}</span>
                <span>({society.reviewCount} reviews)</span>
              </div>
            )}
          </div>

          {/* Tags */}
          {society.tags?.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {society.tags.slice(0, 3).map((tag, index) => (
                <Badge key={index} variant="outline" className="text-xs">
                  {tag}
                </Badge>
              ))}
              {society.tags.length > 3 && (
                <Badge variant="outline" className="text-xs">
                  +{society.tags.length - 3} more
                </Badge>
              )}
            </div>
          )}

          {/* Actions */}
          {showActions && (
            <div className="flex space-x-2 pt-2">
              <Button asChild className="flex-1">
                <Link to={`/societies/${society.id}`}>
                  View Profile
                </Link>
              </Button>
              <Button variant="outline" size="icon" asChild>
                <a href={society.website || '#'} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="h-4 w-4" />
                </a>
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

export default SocietyCard
