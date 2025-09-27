import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { topics, lessons, type Lesson } from '@/data/topics';

interface TopicPageProps {
  params: {
    topicId: string;
  };
}

export default async function TopicPage({ params }: TopicPageProps) {
  const { topicId } = await params;
  const topic = topics.find(t => t.id === topicId);
  
  if (!topic) {
    notFound();
  }

  const topicLessons = lessons.filter(lesson => lesson.topicId === topicId);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link href="/">
            <Button variant="ghost" className="mb-4">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Home
            </Button>
          </Link>
          
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-slate-800 dark:text-slate-100 mb-4">
              {topic.title}
            </h1>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              {topic.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {topicLessons.map((lesson) => (
            <Link key={lesson.id} href={`/topics/${topic.id}/lessons/${lesson.id}`}>
              <Card className="h-full hover:shadow-lg transition-shadow duration-300 cursor-pointer bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
                <CardHeader>
                  <CardTitle className="text-lg text-slate-800 dark:text-slate-100">
                    {lesson.title}
                  </CardTitle>
                  <CardDescription className="text-slate-600 dark:text-slate-300 line-clamp-2">
                    {lesson.content.split('\n')[0]?.replace('#', '').trim() || 'Click to read this lesson'}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-500 dark:text-slate-400">
                      Read lesson
                    </span>
                    <svg
                      className="w-5 h-5 text-slate-400 dark:text-slate-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {topicLessons.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-600 dark:text-slate-300">
              No lessons available for this topic yet.
            </p>
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-slate-600 dark:text-slate-300">
            Built with Vibe Code — CS Learning Hub
          </p>
        </div>
      </footer>
    </div>
  );
}