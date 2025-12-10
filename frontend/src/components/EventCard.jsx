import React from 'react'
import { Link } from 'react-router-dom'
import { Card, CardContent, CardHeader } from './ui/card'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar'
import { Calendar, MapPin, Clock, Users } from 'lucide-react'

const EventCard = ({ event }) => {
  const getCategoryColor = (category) => {
    const colors = {
      'Workshop': 'bg-primary/10 text-primary',
      'Seminar': 'bg-accent/10 text-accent',
      'Sports': 'bg-secondary/10 text-secondary',
      'Cultural': 'bg-error/10 text-error',
      'Competition': 'bg-accent/20 text-accent',
    }
    return colors[category] || 'bg-border-light text-text-secondary-light dark:bg-border-dark dark:text-text-secondary-dark'
  }

  return (
    <Card className="h-full hover:shadow-xl transition-all duration-300 group overflow-hidden bg-surface-light dark:bg-surface-dark border-border-light dark:border-border-dark">
      {/* Event Banner */}
      <CardHeader className="p-0">
        <div className="relative">
          <img
            src={event.banner || '/placeholder-event.jpg'}
            alt={event.title}
            className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Category Badge */}
          <div className="absolute top-3 left-3">
            <Badge className={getCategoryColor(event.category)}>
              {event.category}
            </Badge>
          </div>
          {/* Add Button */}
          <div className="absolute top-3 right-3">
            <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
              Add
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-3">
        {/* Title */}
        <h3 className="text-lg font-semibold text-text-primary-light dark:text-text-primary-dark line-clamp-1 group-hover:text-primary">
          <Link to={`/events/${event.id}`}>{event.title}</Link>
        </h3>

        {/* Society */}
        <div className="flex items-center gap-2">
          <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">{event.society}</span>
        </div>

        {/* Date & Location */}
        <div className="space-y-1 text-sm text-text-secondary-light dark:text-text-secondary-dark">
          <div className="flex items-center gap-2">
            <Calendar className="h-4 w-4 text-primary" />
            <span>{event.date}</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-primary" />
            <span>{event.location}</span>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <span className="text-sm text-text-secondary-light dark:text-text-secondary-dark">⭐ {event.rating}</span>
        </div>
      </CardContent>
    </Card>
  )
}

export default EventCard
