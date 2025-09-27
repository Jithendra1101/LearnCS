import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { topics, lessons } from '@/data/topics';

interface LessonPageProps {
  params: {
    topicId: string;
    lessonId: string;
  };
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { topicId, lessonId } = await params;
  const topic = topics.find(t => t.id === topicId);
  const lesson = lessons.find(l => l.id === lessonId && l.topicId === topicId);
  
  if (!topic || !lesson) {
    notFound();
  }

  // Convert markdown-like content to HTML for better rendering
  const formatContent = (content: string) => {
    return content
      .replace(/^# (.*$)/gim, '<h1 class="text-3xl font-bold mb-4 text-slate-800 dark:text-slate-100">$1</h1>')
      .replace(/^## (.*$)/gim, '<h2 class="text-2xl font-semibold mb-3 mt-6 text-slate-800 dark:text-slate-100">$1</h2>')
      .replace(/^### (.*$)/gim, '<h3 class="text-xl font-semibold mb-2 mt-4 text-slate-800 dark:text-slate-100">$1</h3>')
      .replace(/\*\*(.*?)\*\*/g, '<strong class="font-semibold">$1</strong>')
      .replace(/^\- (.*$)/gim, '<li class="ml-4 mb-1">• $1</li>')
      .replace(/(<li.*>.*<\/li>)/s, '<ul class="list-disc mb-4">$1</ul>')
      .replace(/\n\n/g, '</p><p class="mb-4">')
      .replace(/^(?!<[h|u|l])/gm, '<p class="mb-4">')
      .replace(/<p class="mb-4"><\/p>/g, '');
  };

  const formattedContent = formatContent(lesson.content);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800">
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="mb-8">
          <Link href={`/topics/${topicId}`}>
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
              Back to {topic.title}
            </Button>
          </Link>
          
          <Card className="bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700">
            <CardContent className="p-8">
              <div className="mb-6">
                <div className="text-sm text-slate-500 dark:text-slate-400 mb-2">
                  {topic.title}
                </div>
                <h1 className="text-3xl font-bold text-slate-800 dark:text-slate-100 mb-4">
                  {lesson.title}
                </h1>
              </div>
              
              <div 
                className="prose prose-lg max-w-none text-slate-700 dark:text-slate-300"
                dangerouslySetInnerHTML={{ __html: formattedContent }}
              />
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 text-center">
          <Link href={`/topics/${topicId}`}>
            <Button variant="outline">
              View All Lessons in {topic.title}
            </Button>
          </Link>
        </div>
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