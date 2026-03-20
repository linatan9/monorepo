import { useState, useMemo } from "react";
import { Star, MessageSquare, Search } from "lucide-react";
import {
  Card,
  CardContent,
  Badge,
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  Button,
  Textarea,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@origen-kit/ui";

// ─── Types ────────────────────────────────────────────────────────────────────

type Sentiment = "positive" | "neutral" | "negative";
type Category =
  | "user_experience"
  | "application_process"
  | "support"
  | "pricing"
  | "features"
  | "other";

type FeedbackItem = {
  id: string;
  customer_name: string;
  customer_email: string;
  rating: number;
  sentiment: Sentiment;
  category: Category;
  message: string;
  created_date: string;
};

// ─── Data ─────────────────────────────────────────────────────────────────────

const FEEDBACK_DATA: FeedbackItem[] = [
  {
    id: "FB-001",
    customer_name: "Sarah Chen",
    customer_email: "sarah@nextgenfitness.com",
    rating: 5,
    sentiment: "positive",
    category: "application_process",
    message:
      "The application process was incredibly smooth! Our partner made everything easy to understand and guided us through each step. We received funding in just 3 weeks.",
    created_date: "2026-03-10",
  },
  {
    id: "FB-002",
    customer_name: "Michael Rodriguez",
    customer_email: "michael@urbancoffee.com",
    rating: 5,
    sentiment: "positive",
    category: "support",
    message:
      "Outstanding customer support! Our partner was always available to answer questions and provided excellent guidance throughout the entire process.",
    created_date: "2026-03-08",
  },
  {
    id: "FB-003",
    customer_name: "Emily Watson",
    customer_email: "emily@artisanbakery.com",
    rating: 4,
    sentiment: "positive",
    category: "user_experience",
    message:
      "Great experience overall. The portal was easy to use and we could track our application status in real-time. Only minor issue was uploading large documents.",
    created_date: "2026-03-05",
  },
  {
    id: "FB-004",
    customer_name: "David Kim",
    customer_email: "david@fashionforward.com",
    rating: 3,
    sentiment: "neutral",
    category: "pricing",
    message:
      "The interest rates are competitive but not the lowest we've seen. However, the quick approval process and excellent service made up for it.",
    created_date: "2026-03-03",
  },
  {
    id: "FB-005",
    customer_name: "Jessica Thompson",
    customer_email: "jessica@mobilemechanic.com",
    rating: 5,
    sentiment: "positive",
    category: "features",
    message:
      "Love the dashboard features! Being able to see everything in one place and communicate directly with our advisor has been invaluable.",
    created_date: "2026-02-28",
  },
  {
    id: "FB-006",
    customer_name: "Robert Martinez",
    customer_email: "robert@greenergy.com",
    rating: 4,
    sentiment: "positive",
    category: "application_process",
    message:
      "Very professional team. The document requirements were clear and our partner helped us prepare everything properly. Funded in under a month!",
    created_date: "2026-02-25",
  },
  {
    id: "FB-007",
    customer_name: "Amanda Foster",
    customer_email: "amanda@boutiquehotel.com",
    rating: 2,
    sentiment: "negative",
    category: "application_process",
    message:
      "The process took longer than expected. We were told 2-3 weeks but it ended up taking 6 weeks. More transparency on timelines would be helpful.",
    created_date: "2026-02-20",
  },
  {
    id: "FB-008",
    customer_name: "James Wilson",
    customer_email: "james@sustainability.com",
    rating: 5,
    sentiment: "positive",
    category: "support",
    message:
      "Our partner went above and beyond! They helped us understand all our options and found the perfect loan product for our needs. Highly recommend!",
    created_date: "2026-02-15",
  },
];

// ─── Utils ────────────────────────────────────────────────────────────────────

const getSentimentColor = (sentiment: Sentiment): string => {
  const colors = {
    positive: "bg-green-100 text-green-700 border-green-200",
    neutral: "bg-slate-100 text-slate-700 border-slate-200",
    negative: "bg-red-100 text-red-700 border-red-200",
  };
  return colors[sentiment];
};

const formatCategoryLabel = (category: string): string => {
  return category.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

// ─── Component ────────────────────────────────────────────────────────────────

export function CustomerFeedbackPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [selectedRating, setSelectedRating] = useState<string>("all");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedFeedback, setSelectedFeedback] = useState<FeedbackItem | null>(
    null,
  );
  const [internalNotes, setInternalNotes] = useState<string>("");
  const [status, setStatus] = useState<string>("new");

  const handleOpenFeedback = (item: FeedbackItem) => {
    setSelectedFeedback(item);
    setInternalNotes("");
    setStatus("new");
  };

  const handleSaveChanges = () => {
    // Mock save - in real app would call API
    console.log("Saving changes:", {
      id: selectedFeedback?.id,
      internalNotes,
      status,
    });
    setSelectedFeedback(null);
  };

  // Calculate metrics
  const metrics = useMemo(() => {
    const avgRating = (
      FEEDBACK_DATA.reduce((sum, f) => sum + f.rating, 0) / FEEDBACK_DATA.length
    ).toFixed(1);
    const sentimentBreakdown = FEEDBACK_DATA.reduce(
      (acc, f) => {
        acc[f.sentiment] = (acc[f.sentiment] || 0) + 1;
        return acc;
      },
      {} as Record<Sentiment, number>,
    );

    return {
      avgRating,
      totalFeedback: FEEDBACK_DATA.length,
      sentimentBreakdown,
    };
  }, []);

  // Filter feedback
  const filteredFeedback = useMemo(() => {
    return FEEDBACK_DATA.filter((f) => {
      const categoryMatch =
        selectedCategory === "all" || f.category === selectedCategory;
      const ratingMatch =
        selectedRating === "all" || f.rating === parseInt(selectedRating);
      const searchMatch =
        f.customer_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        f.message.toLowerCase().includes(searchTerm.toLowerCase());
      return categoryMatch && ratingMatch && searchMatch;
    });
  }, [selectedCategory, selectedRating, searchTerm]);

  return (
    <div className="space-y-6">
      {/* Metrics */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card
          className="border-2"
          style={{ borderColor: "hsl(var(--primary))" }}
        >
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1 text-sm">
                  Average Rating
                </p>
                <p className="text-foreground text-3xl font-bold">
                  {metrics.avgRating}
                </p>
              </div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-5 w-5 ${
                      i < Math.round(parseFloat(metrics.avgRating))
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-muted"
                    }`}
                  />
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border border-2">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-muted-foreground mb-1 text-sm">
                  Total Feedback
                </p>
                <p className="text-foreground text-3xl font-bold">
                  {metrics.totalFeedback}
                </p>
              </div>
              <MessageSquare
                className="h-10 w-10 opacity-20"
                style={{ color: "hsl(var(--primary))" }}
              />
            </div>
          </CardContent>
        </Card>

        <Card className="border-border border-2">
          <CardContent className="p-6">
            <div>
              <p className="text-muted-foreground mb-2 text-sm">
                Sentiment Breakdown
              </p>
              <div className="space-y-1">
                {Object.entries(metrics.sentimentBreakdown).map(
                  ([sentiment, count]) => (
                    <div
                      key={sentiment}
                      className="flex justify-between text-sm"
                    >
                      <span className="text-muted-foreground capitalize">
                        {sentiment}
                      </span>
                      <span className="text-foreground font-semibold">
                        {count}
                      </span>
                    </div>
                  ),
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="border-border border-2">
        <CardContent className="p-6">
          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="text-foreground mb-2 block text-sm font-medium">
                Search
              </label>
              <div className="relative">
                <Search className="text-muted-foreground absolute left-3 top-2.5 h-4 w-4" />
                <input
                  type="text"
                  placeholder="Search feedback..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary w-full rounded-lg border-2 py-2 pl-10 pr-4 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-foreground mb-2 block text-sm font-medium">
                Category
              </label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="border-border bg-background text-foreground focus:border-primary w-full rounded-lg border-2 px-4 py-2 focus:outline-none"
              >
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
              <label className="text-foreground mb-2 block text-sm font-medium">
                Rating
              </label>
              <select
                value={selectedRating}
                onChange={(e) => setSelectedRating(e.target.value)}
                className="border-border bg-background text-foreground focus:border-primary w-full rounded-lg border-2 px-4 py-2 focus:outline-none"
              >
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

      {/* Feedback List */}
      <div className="space-y-3">
        <h3 className="text-foreground text-lg font-bold">
          Feedback ({filteredFeedback.length})
        </h3>

        {filteredFeedback.length === 0 ? (
          <Card className="border-border border-2">
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">
                No feedback found matching your filters.
              </p>
            </CardContent>
          </Card>
        ) : (
          filteredFeedback.map((item) => (
            <Card
              key={item.id}
              className="border-border hover:border-primary/30 cursor-pointer border-2 transition-all"
              onClick={() => handleOpenFeedback(item)}
            >
              <CardContent className="p-6">
                <div className="mb-3 flex items-start justify-between">
                  <div>
                    <p className="text-foreground font-semibold">
                      {item.customer_name}
                    </p>
                    <p className="text-muted-foreground text-sm">
                      {item.customer_email}
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < item.rating
                              ? "fill-yellow-400 text-yellow-400"
                              : "text-muted"
                          }`}
                        />
                      ))}
                    </div>
                    <Badge
                      className={`${getSentimentColor(item.sentiment)} border`}
                    >
                      {item.sentiment}
                    </Badge>
                  </div>
                </div>

                <p className="text-foreground mb-3">{item.message}</p>

                <div className="flex items-center justify-between">
                  <Badge variant="outline" className="border-border">
                    {formatCategoryLabel(item.category)}
                  </Badge>
                  <span className="text-muted-foreground text-xs">
                    {new Date(item.created_date).toLocaleDateString()}
                  </span>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>

      {/* Detail Modal */}
      <Dialog
        open={!!selectedFeedback}
        onOpenChange={() => setSelectedFeedback(null)}
      >
        <DialogContent className="max-h-[90vh] max-w-2xl overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="flex items-center justify-between">
              {selectedFeedback?.customer_name}'s Feedback
            </DialogTitle>
          </DialogHeader>

          {selectedFeedback && (
            <div className="space-y-4 pt-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <p className="text-muted-foreground mb-1 text-sm">Email</p>
                  <p className="text-foreground font-semibold">
                    {selectedFeedback.customer_email}
                  </p>
                </div>
                <div>
                  <p className="text-muted-foreground mb-1 text-sm">Category</p>
                  <p className="text-foreground font-semibold capitalize">
                    {formatCategoryLabel(selectedFeedback.category)}
                  </p>
                </div>
              </div>

              <div>
                <p className="text-muted-foreground mb-2 text-sm">Rating</p>
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-5 w-5 ${
                        i < selectedFeedback.rating
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-muted"
                      }`}
                    />
                  ))}
                </div>
              </div>

              <div>
                <p className="text-muted-foreground mb-2 text-sm">
                  Feedback Message
                </p>
                <div className="bg-muted/50 text-foreground rounded-lg p-4">
                  {selectedFeedback.message}
                </div>
              </div>

              <div>
                <p className="text-muted-foreground mb-2 text-sm">
                  Internal Notes
                </p>
                <Textarea
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="Add internal notes..."
                  className="min-h-[80px]"
                />
              </div>

              <div>
                <p className="text-muted-foreground mb-2 text-sm">Status</p>
                <Select value={status} onValueChange={setStatus}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="new">New</SelectItem>
                    <SelectItem value="reviewed">Reviewed</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="border-border flex gap-3 border-t pt-4">
                <Button onClick={handleSaveChanges} className="flex-1">
                  Save Changes
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setSelectedFeedback(null)}
                >
                  Close
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
