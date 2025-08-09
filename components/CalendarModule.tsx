import React, { useState } from 'react';
import { Calendar, ChevronDown, Gift, Briefcase, Users, Star, Filter, PlaneTakeoff } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface Event {
  id: string;
  title: string;
  time?: string;
  description?: string;
  type: 'birthday' | 'work-anniversary' | 'meeting' | 'event' | 'out-of-office';
  startDate: Date;
  endDate: Date;
}

const CalendarModule = () => {
  const [activeFilter, setActiveFilter] = useState<string>('ALL TYPES');
  
  // Get today's date
  const today = new Date();
  
  // Calculate next 5 business days (weekdays only)
  const getBusinessDays = (startDate: Date, numDays: number) => {
    const days = [];
    let currentDate = new Date(startDate);
    
    while (days.length < numDays) {
      const dayOfWeek = currentDate.getDay();
      // Skip weekends (0 = Sunday, 6 = Saturday)
      if (dayOfWeek !== 0 && dayOfWeek !== 6) {
        days.push(new Date(currentDate));
      }
      currentDate.setDate(currentDate.getDate() + 1);
    }
    return days;
  };

  const days = getBusinessDays(today, 5);

  // Events with enhanced data for tooltips
  const events: Event[] = [
    {
      id: '1',
      title: "Karen Piper",
      time: '9:00 AM',
      description: "Birthday celebration",
      type: 'birthday',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate())
    },
    {
      id: '2',
      title: "Team Standup Meeting",
      time: '10:30 AM - 11:00 AM',
      description: "Daily standup with the development team",
      type: 'meeting',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate())
    },
    {
      id: '3',
      title: "John Smith",
      time: '2:00 PM',
      description: "5 year work anniversary",
      type: 'work-anniversary',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate()),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate())
    },
    {
      id: '4',
      title: "Design Sprint Workshop",
      time: '9:00 AM - 5:00 PM',
      description: "3-day intensive design workshop for new product features",
      type: 'event',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3)
    },
    {
      id: '5',
      title: "Project Review Meeting",
      time: '3:00 PM - 4:00 PM',
      description: "Quarterly project review with stakeholders",
      type: 'meeting',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2)
    },
    {
      id: '6',
      title: "Sarah Johnson",
      time: '4:00 PM',
      description: "Birthday celebration",
      type: 'birthday',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 4)
    },
    {
      id: '7',
      title: "Marketing Team Sync",
      time: '1:00 PM - 2:00 PM',
      description: "Weekly marketing team synchronization meeting",
      type: 'meeting',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 5)
    },
    {
      id: '8',
      title: "Alex Chen - OOO",
      time: 'All day',
      description: "Vacation in Hawaii",
      type: 'out-of-office',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 2)
    },
    {
      id: '9',
      title: "Maria Garcia - OOO",
      time: 'All day',
      description: "Medical appointment",
      type: 'out-of-office',
      startDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3),
      endDate: new Date(today.getFullYear(), today.getMonth(), today.getDate() + 3)
    }
  ];

  const filters = [
    { name: 'ALL TYPES', color: 'bg-white', icon: Filter },
    { name: 'BIRTHDAYS', color: 'bg-pink-500', icon: Gift },
    { name: 'WORK ANNIVERSARIES', color: 'bg-yellow-500', icon: Briefcase },
    { name: 'MEETINGS', color: 'bg-blue-500', icon: Users },
    { name: 'EVENTS', color: 'bg-green-500', icon: Star },
    { name: 'OUT OF OFFICE', color: 'bg-orange-500', icon: PlaneTakeoff }
  ];

  // Filter events based on active filter and date range
  const getFilteredEvents = () => {
    let filtered = events.filter(event => {
      // Only show events that intersect with our date range
      const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
      const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      const rangeStart = new Date(days[0].getFullYear(), days[0].getMonth(), days[0].getDate());
      const rangeEnd = new Date(days[days.length - 1].getFullYear(), days[days.length - 1].getMonth(), days[days.length - 1].getDate());
      
      return eventEnd >= rangeStart && eventStart <= rangeEnd;
    });

    if (activeFilter === 'ALL TYPES') return filtered;
    
    const filterTypeMap = {
      'BIRTHDAYS': 'birthday',
      'WORK ANNIVERSARIES': 'work-anniversary', 
      'MEETINGS': 'meeting',
      'EVENTS': 'event',
      'OUT OF OFFICE': 'out-of-office'
    };

    return filtered.filter(event => 
      event.type === filterTypeMap[activeFilter as keyof typeof filterTypeMap]
    );
  };

  // Get single day events for a specific day
  const getSingleDayEventsForDay = (date: Date) => {
    return getFilteredEvents().filter(event => {
      const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
      const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      const checkDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());
      
      // Only single day events that match this exact date
      return eventStart.getTime() === eventEnd.getTime() && eventStart.getTime() === checkDate.getTime();
    });
  };

  // Get multi-day events that need to span columns
  const getMultiDayEvents = () => {
    return getFilteredEvents().filter(event => {
      const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
      const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
      return eventStart.getTime() !== eventEnd.getTime();
    });
  };

  // Calculate grid position for multi-day events
  const getEventGridPosition = (event: Event) => {
    const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
    const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
    
    let startColumn = 1;
    let endColumn = 1;

    // Find start column
    for (let i = 0; i < days.length; i++) {
      const dayDate = new Date(days[i].getFullYear(), days[i].getMonth(), days[i].getDate());
      if (dayDate.getTime() === eventStart.getTime()) {
        startColumn = i + 1;
        break;
      }
      if (dayDate > eventStart) {
        startColumn = i + 1;
        break;
      }
    }

    // Find end column
    for (let i = days.length - 1; i >= 0; i--) {
      const dayDate = new Date(days[i].getFullYear(), days[i].getMonth(), days[i].getDate());
      if (dayDate.getTime() === eventEnd.getTime()) {
        endColumn = i + 2; // +2 because grid-column-end is exclusive
        break;
      }
      if (dayDate < eventEnd) {
        endColumn = i + 2;
        break;
      }
    }

    return { startColumn, endColumn };
  };

  const formatDayLabel = (date: Date, index: number) => {
    if (index === 0) return 'TODAY';
    if (index === 1) return 'TOMORROW';
    
    return date.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    }).toUpperCase();
  };

  const getEventIcon = (type: string) => {
    switch (type) {
      case 'birthday': return Gift;
      case 'work-anniversary': return Briefcase;
      case 'meeting': return Users;
      case 'event': return Star;
      case 'out-of-office': return PlaneTakeoff;
      default: return Calendar;
    }
  };

  const getEventColorBar = (type: string) => {
    switch (type) {
      case 'birthday': return 'bg-pink-500';
      case 'work-anniversary': return 'bg-yellow-500';
      case 'meeting': return 'bg-blue-500';
      case 'event': return 'bg-green-500';
      case 'out-of-office': return 'bg-orange-500';
      default: return 'bg-gray-500';
    }
  };

  const getEventBackgroundColor = (type: string) => {
    switch (type) {
      case 'birthday': return 'bg-pink-500/10 hover:bg-pink-500/20';
      case 'work-anniversary': return 'bg-yellow-500/10 hover:bg-yellow-500/20';
      case 'meeting': return 'bg-blue-500/10 hover:bg-blue-500/20';
      case 'event': return 'bg-green-500/10 hover:bg-green-500/20';
      case 'out-of-office': return 'bg-orange-500/10 hover:bg-orange-500/20';
      default: return 'bg-gray-500/10 hover:bg-gray-500/20';
    }
  };

  const getDayIndicatorColor = (dayEvents: Event[], isToday: boolean) => {
    if (isToday) return 'bg-blue-500';
    if (dayEvents.length > 0) return 'bg-green-500';
    return 'bg-gray-600';
  };

  const formatDateRange = (startDate: Date, endDate: Date) => {
    const start = startDate.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
    const end = endDate.toLocaleDateString('en-US', { 
      weekday: 'short', 
      month: 'short', 
      day: 'numeric' 
    });
    
    if (start === end) return start;
    return `${start} → ${end}`;
  };

  const multiDayEvents = getMultiDayEvents();

  return (
    <TooltipProvider>
      <div className="w-full max-w-6xl mx-auto">
        <div className="bg-slate-900 text-white rounded-2xl p-4 md:p-6 shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="p-1.5 bg-blue-500/20 rounded-lg">
              <Calendar size={18} className="text-blue-400" />
            </div>
            <div>
              <h1 className="text-lg md:text-xl font-semibold tracking-wide text-white">
                THIS WEEK'S MOMENTS
              </h1>
              <p className="text-slate-400 text-xs mt-0.5">Stay on top of what matters</p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.name;
              const IconComponent = filter.icon;
              
              return (
                <button
                  key={filter.name}
                  onClick={() => setActiveFilter(filter.name)}
                  className={`px-2.5 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                    isActive 
                      ? 'bg-white text-slate-900 shadow-lg' 
                      : 'bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700'
                  }`}
                >
                  <IconComponent size={12} />
                  <span className="hidden sm:inline text-xs">{filter.name}</span>
                </button>
              );
            })}
          </div>

          {/* Calendar Container */}
          <div className="space-y-4">
            {/* Day Headers */}
            <div className="grid grid-cols-5 gap-3">
              {days.map((day, dayIndex) => {
                const singleDayEvents = getSingleDayEventsForDay(day);
                const allDayEvents = [...singleDayEvents, ...multiDayEvents.filter(event => {
                  const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
                  const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
                  const checkDate = new Date(day.getFullYear(), day.getMonth(), day.getDate());
                  return checkDate >= eventStart && checkDate <= eventEnd;
                })];
                const isToday = dayIndex === 0;
                
                return (
                  <div key={dayIndex} className="flex items-center gap-2">
                    <div className={`w-1.5 h-1.5 rounded-full ${getDayIndicatorColor(allDayEvents, isToday)} shadow-lg`}></div>
                    <div>
                      <h3 className={`text-xs font-semibold tracking-wider ${
                        isToday ? 'text-blue-400' : allDayEvents.length > 0 ? 'text-white' : 'text-slate-400'
                      }`}>
                        {formatDayLabel(day, dayIndex)}
                      </h3>
                      <p className="text-xs text-slate-500">({allDayEvents.length})</p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Events Container - CSS Grid for spanning */}
            <div className="relative space-y-0.5">
              {/* Multi-day events that span columns */}
              <div className="grid grid-cols-5 gap-3 mb-1">
                {multiDayEvents.map((event) => {
                  const { startColumn, endColumn } = getEventGridPosition(event);
                  const IconComponent = getEventIcon(event.type);
                  
                  return (
                    <Tooltip key={event.id}>
                      <TooltipTrigger asChild>
                        <div
                          className="group col-span-full cursor-pointer"
                          style={{
                            gridColumnStart: startColumn,
                            gridColumnEnd: endColumn
                          }}
                        >
                          <div className={`${getEventBackgroundColor(event.type)} border-l-4 ${getEventColorBar(event.type).replace('bg-', 'border-')} rounded-md px-2 py-1 transition-all duration-200`}>
                            <div className="flex items-center gap-1.5">
                              <IconComponent size={10} className="text-white/80 flex-shrink-0" />
                              <div className="flex-1 min-w-0">
                                <p className="text-xs font-medium text-white truncate">
                                  {event.title}
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent className="max-w-xs">
                        <div className="space-y-1">
                          <p className="font-medium text-sm">{event.title}</p>
                          <p className="text-xs text-muted-foreground">{formatDateRange(event.startDate, event.endDate)}</p>
                          {event.time && <p className="text-xs text-muted-foreground">{event.time}</p>}
                          {event.description && <p className="text-xs">{event.description}</p>}
                        </div>
                      </TooltipContent>
                    </Tooltip>
                  );
                })}
              </div>

              {/* Single day events in their respective columns */}
              <div className="grid grid-cols-5 gap-3">
                {days.map((day, dayIndex) => {
                  const singleDayEvents = getSingleDayEventsForDay(day);
                  
                  return (
                    <div key={dayIndex} className="space-y-0.5">
                      {singleDayEvents.map((event) => {
                        const IconComponent = getEventIcon(event.type);
                        
                        return (
                          <Tooltip key={event.id}>
                            <TooltipTrigger asChild>
                              <div className="group cursor-pointer">
                                <div className={`${getEventBackgroundColor(event.type)} border-l-4 ${getEventColorBar(event.type).replace('bg-', 'border-')} rounded-md px-2 py-1 transition-all duration-200`}>
                                  <div className="flex items-center gap-1.5">
                                    <IconComponent size={10} className="text-white/80 flex-shrink-0" />
                                    <div className="flex-1 min-w-0">
                                      <p className="text-xs font-medium text-white">
                                        {event.title}
                                      </p>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </TooltipTrigger>
                            <TooltipContent className="max-w-xs">
                              <div className="space-y-1">
                                <p className="font-medium text-sm">{event.title}</p>
                                <p className="text-xs text-muted-foreground">{formatDateRange(event.startDate, event.endDate)}</p>
                                {event.time && <p className="text-xs text-muted-foreground">{event.time}</p>}
                                {event.description && <p className="text-xs">{event.description}</p>}
                              </div>
                            </TooltipContent>
                          </Tooltip>
                        );
                      })}
                      
                      {/* Empty state for days with no single-day events */}
                      {singleDayEvents.length === 0 && multiDayEvents.filter(event => {
                        const eventStart = new Date(event.startDate.getFullYear(), event.startDate.getMonth(), event.startDate.getDate());
                        const eventEnd = new Date(event.endDate.getFullYear(), event.endDate.getMonth(), event.endDate.getDate());
                        const checkDate = new Date(day.getFullYear(), day.getMonth(), day.getDate());
                        return checkDate >= eventStart && checkDate <= eventEnd;
                      }).length === 0 && (
                        <div className="text-slate-600 text-xs text-center py-3">
                          No events
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Footer Summary */}
          <div className="mt-6 pt-4 border-t border-slate-800">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="text-slate-400 text-xs">
                {getFilteredEvents().length} total events this week
              </div>
              <button className="text-blue-400 hover:text-blue-300 text-xs font-medium flex items-center gap-1.5 transition-colors duration-200">
                View full calendar
                <ChevronDown size={12} className="rotate-[-90deg]" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
};

export default CalendarModule;