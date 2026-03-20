export const customerFeedbackPlaygroundCode = `import { Card, CardContent, Badge, Dialog, DialogContent, DialogHeader, DialogTitle, Button, Textarea, Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@origen-kit/ui"
import { Star, MessageSquare, Search } from "lucide-react"

export function Pattern() {
  const [selectedFeedback, setSelectedFeedback] = React.useState(null)
  const [selectedCategory, setSelectedCategory] = React.useState("all")
  const [selectedRating, setSelectedRating] = React.useState("all")
  const [searchTerm, setSearchTerm] = React.useState("")
  const [internalNotes, setInternalNotes] = React.useState("")
  const [status, setStatus] = React.useState("new")

  const FEEDBACK_DATA = [
    {
      id: "FB-001",
      customer_name: "Sarah Chen",
      customer_email: "sarah@nextgenfitness.com",
      rating: 5,
      sentiment: "positive",
      category: "application_process",
      message: "The application process was incredibly smooth!",
      created_date: "2026-03-10",
    },
    {
      id: "FB-002",
      customer_name: "Michael Rodriguez",
      customer_email: "michael@urbancoffee.com",
      rating: 4,
      sentiment: "positive",
      category: "support",
      message: "Great experience overall.",
      created_date: "2026-03-08",
    },
    {
      id: "FB-003",
      customer_name: "David Kim",
      customer_email: "david@fashionforward.com",
      rating: 3,
      sentiment: "neutral",
      category: "pricing",
      message: "The interest rates are competitive.",
      created_date: "2026-03-03",
    },
  ]

  const getSentimentColor = (sentiment) => {
    const colors = {
      positive: "bg-green-100 text-green-700 border-green-200",
      neutral: "bg-slate-100 text-slate-700 border-slate-200",
      negative: "bg-red-100 text-red-700 border-red-200",
    }
    return colors[sentiment]
  }

  const formatCategoryLabel = (category) => {
    return category.replace(/_/g, " ").replace(/\\b\\w/g, (l) => l.toUpperCase())
  }

  const handleOpenFeedback = (item) => {
    setSelectedFeedback(item)
    setInternalNotes("")
    setStatus("new")
  }

  const handleSaveChanges = () => {
    console.log("Saving:", { id: selectedFeedback?.id, internalNotes, status })
    setSelectedFeedback(null)
  }

  const filteredFeedback = FEEDBACK_DATA.filter((f) => {
    const categoryMatch = selectedCategory === "all" || f.category === selectedCategory
    const ratingMatch = selectedRating === "all" || f.rating === parseInt(selectedRating)
    const searchMatch = f.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) || f.message.toLowerCase().includes(searchTerm.toLowerCase())
    return categoryMatch && ratingMatch && searchMatch
  })

  const avgRating = (FEEDBACK_DATA.reduce((sum, f) => sum + f.rating, 0) / FEEDBACK_DATA.length).toFixed(1)
  const sentimentBreakdown = FEEDBACK_DATA.reduce((acc, f) => {
    acc[f.sentiment] = (acc[f.sentiment] || 0) + 1
    return acc
  }, {})

  return (
    <div className="space-y-6">
      <div className="grid md:grid-cols-3 gap-4">
        <Card className="border-2 border-primary">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Average Rating</p>
                <p className="text-3xl font-bold text-foreground">{avgRating}</p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={\`w-5 h-5 \${i < Math.round(parseFloat(avgRating)) ? "fill-yellow-400 text-yellow-400" : "text-muted"}\`} />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-border">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Feedback</p>
                <p className="text-3xl font-bold text-foreground">{FEEDBACK_DATA.length}</p>
              </div>
              <MessageSquare className="w-10 h-10 opacity-20 text-primary" />
            </div>
          </CardContent>
        </Card>

        <Card className="border-2 border-border">
          <CardContent className="p-6">
            <div>
              <p className="text-sm text-muted-foreground mb-2">Sentiment Breakdown</p>
              <div className="space-y-1">
                {Object.entries(sentimentBreakdown).map(([sentiment, count]) => (
                  <div key={sentiment} className="flex justify-between text-sm">
                    <span className="capitalize text-muted-foreground">{sentiment}</span>
                    <span className="font-semibold text-foreground">{count}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-2 border-border">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Search</label>
              <div className="relative">
                <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search feedback..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-10 pr-4 py-2 border-2 border-border rounded-lg bg-background text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Category</label>
              <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="w-full px-4 py-2 border-2 border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary">
                <option value="all">All Categories</option>
                <option value="user_experience">User Experience</option>
                <option value="application_process">Application Process</option>
                <option value="support">Customer Support</option>
                <option value="pricing">Pricing</option>
                <option value="features">Features</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-2 block">Rating</label>
              <select value={selectedRating} onChange={(e) => setSelectedRating(e.target.value)} className="w-full px-4 py-2 border-2 border-border rounded-lg bg-background text-foreground focus:outline-none focus:border-primary">
                <option value="all">All Ratings</option>
                <option value="5">5 Stars</option>
                <option value="4">4 Stars</option>
                <option value="3">3 Stars</option>
                <option value="2">2 Stars</option>
                <option value="1">1 Star</option>
              </select>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="space-y-3">
        <h3 className="text-lg font-bold text-foreground">Feedback ({filteredFeedback.length})</h3>
        {filteredFeedback.length === 0 ? (
          <Card className="border-2 border-border">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No feedback found.</p>
            </CardContent>
          </Card>
        ) : (
          filteredFeedback.map((item) => (
            <Card key={item.id} className="border-2 border-border hover:border-primary/30 transition-all cursor-pointer" onClick={() => handleOpenFeedback(item)}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-semibold text-foreground">{item.customer_name}</p>
                    <p className="text-sm text-muted-foreground">{item.customer_email}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className={\`w-4 h-4 \${i < item.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}\`} />
                      ))}
                    </div>
                    <Badge className={\`\${getSentimentColor(item.sentiment)} border\`}>{item.sentiment}</Badge>
                  </div>
                </div>
                <p className="text-foreground mb-3">{item.message}</p>
                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-border">{formatCategoryLabel(item.category)}</Badge>
                  <span className="text-xs text-muted-foreground">{new Date(item.created_date).toLocaleDateString()}</span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      <Dialog open={!!selectedFeedback} onOpenChange={() => setSelectedFeedback(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedFeedback?.customer_name}'s Feedback</DialogTitle>
          </DialogHeader>
          {selectedFeedback && (
            <div className="space-y-4 pt-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Email</p>
                  <p className="font-semibold text-foreground">{selectedFeedback.customer_email}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Category</p>
                  <p className="font-semibold text-foreground capitalize">{formatCategoryLabel(selectedFeedback.category)}</p>
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Rating</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={\`w-5 h-5 \${i < selectedFeedback.rating ? "fill-yellow-400 text-yellow-400" : "text-muted"}\`} />
                  ))}
                </div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Feedback Message</p>
                <div className="bg-muted/50 p-4 rounded-lg text-foreground">{selectedFeedback.message}</div>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Internal Notes</p>
                <Textarea value={internalNotes} onChange={(e) => setInternalNotes(e.target.value)} placeholder="Add internal notes..." className="min-h-[80px]" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Status</p>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex gap-3 pt-4 border-t border-border">
                <Button onClick={handleSaveChanges} className="flex-1">Save Changes</Button>
                <Button variant="outline" onClick={() => setSelectedFeedback(null)}>Close</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}`;
