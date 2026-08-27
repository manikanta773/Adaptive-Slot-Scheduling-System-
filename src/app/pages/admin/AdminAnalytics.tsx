import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { AdvancedAnalytics } from '../../components/AdvancedAnalytics';
import { MLPredictions } from '../../components/MLPredictions';
import { BarChart3, Brain } from 'lucide-react';

export default function AdminAnalytics() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl mb-2">Analytics & Insights</h1>
        <p className="text-gray-600">
          Comprehensive analytics dashboard with ML-powered predictions and performance metrics
        </p>
      </div>

      <Tabs defaultValue="analytics" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Advanced Analytics
          </TabsTrigger>
          <TabsTrigger value="ml" className="flex items-center gap-2">
            <Brain className="w-4 h-4" />
            ML Predictions
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analytics" className="mt-6">
          <AdvancedAnalytics />
        </TabsContent>

        <TabsContent value="ml" className="mt-6">
          <MLPredictions />
        </TabsContent>
      </Tabs>
    </div>
  );
}
