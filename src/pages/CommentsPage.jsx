import { useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  MessageSquarePlus,
  Star,
  ThumbsUp,
  UserCheck,
} from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input, Textarea } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { INITIAL_COMMENTS } from '@/data/recruitmentData';
import { postRecruitmentComment } from '@/services/api';

const commentSchema = z.object({
  author: z.string().trim().min(2, 'Please enter your full name (at least 2 characters).'),
  role: z.string().trim().min(2, 'Please specify your role (e.g., Candidate, Recruiter).'),
  category: z.enum([
    'Candidate Experience',
    'Recruiter Workflow',
    'Platform Usability',
  ]),
  rating: z.coerce.number().min(1).max(5),
  comment: z
    .string()
    .trim()
    .min(12, 'Please share at least 12 characters of feedback.')
    .max(500, 'Feedback must be 500 characters or fewer.'),
});

const CATEGORIES = [
  'All',
  'Candidate Experience',
  'Recruiter Workflow',
  'Platform Usability',
];

export function CommentsPage() {
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [helpfulIds, setHelpfulIds] = useState([]);
  const [submitStatus, setSubmitStatus] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(commentSchema),
    defaultValues: {
      author: '',
      role: '',
      category: 'Candidate Experience',
      rating: 5,
      comment: '',
    },
  });

  const currentRating = watch('rating');

  const filteredComments = useMemo(() => {
    if (selectedCategory === 'All') return comments;
    return comments.filter((item) => item.category === selectedCategory);
  }, [comments, selectedCategory]);

  const averageRating = useMemo(() => {
    if (comments.length === 0) return '0.0';
    const total = comments.reduce((sum, c) => sum + c.rating, 0);
    return (total / comments.length).toFixed(1);
  }, [comments]);

  async function onSubmit(data) {
    setSubmitStatus(null);
    try {
      const created = await postRecruitmentComment(data);
      setComments((prev) => [created, ...prev]);
      reset();
      setSubmitStatus({
        type: 'success',
        message: 'Thank you! Your comment has been published.',
      });
    } catch (err) {
      setSubmitStatus({
        type: 'error',
        message: err.message || 'Could not post comment.',
      });
    }
  }

  function handleHelpful(id) {
    if (helpfulIds.includes(id)) return;
    setHelpfulIds((prev) => [...prev, id]);
    setComments((prev) =>
      prev.map((c) => (c.id === id ? { ...c, helpfulCount: c.helpfulCount + 1 } : c))
    );
  }

  return (
    <div className="container space-y-12 py-12 lg:py-16">
      {/* Header */}
      <section className="flex flex-col justify-between gap-6 border-b pb-8 md:flex-row md:items-end">
        <div className="max-w-2xl space-y-3">
          <Badge>Community Comments</Badge>
          <h1 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Candidate & Recruiter Feedback
          </h1>
          <p className="text-base text-muted-foreground">
            Transparent comments from applicants, hiring managers, and HR partners help
            keep our recruitment process fair and responsive.
          </p>
        </div>

        <Card className="w-full md:w-64">
          <CardContent className="flex items-center justify-between p-5">
            <div>
              <p className="text-xs font-medium text-muted-foreground">Average Score</p>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-heading text-3xl font-bold text-foreground">
                  {averageRating}
                </span>
                <span className="text-xs text-muted-foreground">/ 5.0</span>
              </div>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-0.5 text-amber-500">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {comments.length} reviews
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      <div className="grid gap-8 lg:grid-cols-12">
        {/* Left: Comment List */}
        <div className="space-y-5 lg:col-span-7">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                size="sm"
                variant={selectedCategory === category ? 'default' : 'outline'}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredComments.map((item) => {
              const voted = helpfulIds.includes(item.id);
              return (
                <Card key={item.id}>
                  <CardContent className="space-y-3 p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="font-heading text-base font-bold text-foreground">
                            {item.author}
                          </h3>
                          {item.verified && (
                            <Badge variant="success" className="gap-1">
                              <UserCheck className="h-3 w-3" /> Verified
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground">{item.role}</p>
                      </div>
                      <div className="flex items-center gap-1 text-amber-500">
                        {Array.from({ length: 5 }).map((_, idx) => (
                          <Star
                            key={idx}
                            className={`h-4 w-4 ${
                              idx < item.rating ? 'fill-current' : 'text-slate-200'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm leading-relaxed text-foreground/90">
                      {item.comment}
                    </p>

                    <div className="flex items-center justify-between border-t pt-3 text-xs text-muted-foreground">
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary">{item.category}</Badge>
                        <span>{item.createdAt}</span>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant={voted ? 'secondary' : 'ghost'}
                        className="h-8 gap-1.5 text-xs"
                        onClick={() => handleHelpful(item.id)}
                      >
                        <ThumbsUp className="h-3.5 w-3.5" />
                        Helpful ({item.helpfulCount})
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Right: Validated Comment Form */}
        <div className="lg:col-span-5">
          <Card className="sticky top-24">
            <CardHeader>
              <div className="flex items-center gap-2">
                <MessageSquarePlus className="h-5 w-5 text-primary" />
                <CardTitle>Leave a Comment</CardTitle>
              </div>
              <CardDescription>
                Share your recruitment experience. Validated with React Hook Form & Zod.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="space-y-1.5">
                  <Label htmlFor="author">Full Name</Label>
                  <Input
                    id="author"
                    placeholder="e.g. Jordan Lee"
                    {...register('author')}
                  />
                  {errors.author && (
                    <p className="text-xs text-destructive">{errors.author.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="role">Your Role</Label>
                  <Input
                    id="role"
                    placeholder="e.g. Candidate · Product Designer"
                    {...register('role')}
                  />
                  {errors.role && (
                    <p className="text-xs text-destructive">{errors.role.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="category">Feedback Category</Label>
                  <select
                    id="category"
                    {...register('category')}
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="Candidate Experience">Candidate Experience</option>
                    <option value="Recruiter Workflow">Recruiter Workflow</option>
                    <option value="Platform Usability">Platform Usability</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <Label>Rating</Label>
                  <div className="flex items-center gap-1.5">
                    {[1, 2, 3, 4, 5].map((value) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setValue('rating', value, { shouldValidate: true })}
                        className="rounded-md p-1 transition-colors hover:bg-secondary"
                        aria-label={`Rate ${value} out of 5`}
                      >
                        <Star
                          className={`h-5 w-5 ${
                            value <= currentRating
                              ? 'fill-amber-500 text-amber-500'
                              : 'text-slate-300'
                          }`}
                        />
                      </button>
                    ))}
                    <span className="ml-2 text-xs text-muted-foreground">
                      {currentRating} / 5
                    </span>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="comment">Comment</Label>
                  <Textarea
                    id="comment"
                    placeholder="Write your feedback about the interview flow, clarity, or interface..."
                    {...register('comment')}
                  />
                  {errors.comment && (
                    <p className="text-xs text-destructive">{errors.comment.message}</p>
                  )}
                </div>

                {submitStatus && (
                  <div
                    className={`flex items-center gap-2 rounded-md border p-3 text-xs font-medium ${
                      submitStatus.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                        : 'border-destructive/30 bg-destructive/10 text-destructive'
                    }`}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                    <span>{submitStatus.message}</span>
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={isSubmitting}>
                  {isSubmitting ? 'Publishing...' : 'Publish Comment'}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
