import { useState } from 'react';
import { collection, addDoc, query, where, onSnapshot, orderBy, Timestamp } from 'firebase/firestore';
import { db } from '@/firebase/config';
import { useAuthStore } from '@/store/authStore';
import { MessageSquare, Send, AlertTriangle, FileText } from 'lucide-react';

interface Message {
  id: string;
  from: string;
  to: string;
  message: string;
  timestamp: Date;
}

const Communication = () => {
  const { user } = useAuthStore();
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [showPanicButton, setShowPanicButton] = useState(true);
  const [showIncidentForm, setShowIncidentForm] = useState(false);
  const [incidentData, setIncidentData] = useState({
    type: '',
    description: '',
  });

  const handleSendMessage = async () => {
    if (!newMessage.trim() || !user) return;

    try {
      await addDoc(collection(db, 'messages'), {
        from: user.uid,
        fromName: user.displayName,
        to: 'supervisor', // Default to supervisor
        message: newMessage,
        timestamp: Timestamp.now(),
      });
      setNewMessage('');
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  const handlePanicButton = async () => {
    if (!user) return;

    try {
      await addDoc(collection(db, 'emergencyAlerts'), {
        workerId: user.uid,
        workerName: user.displayName,
        type: 'panic',
        timestamp: Timestamp.now(),
        status: 'active',
        location: {
          latitude: 0, // Will be replaced with actual GPS data
          longitude: 0,
        },
      });
      alert('Emergency alert sent!');
    } catch (error) {
      console.error('Error sending panic alert:', error);
    }
  };

  const handleIncidentReport = async () => {
    if (!user || !incidentData.type || !incidentData.description) return;

    try {
      await addDoc(collection(db, 'incidentReports'), {
        workerId: user.uid,
        workerName: user.displayName,
        type: incidentData.type,
        description: incidentData.description,
        timestamp: Timestamp.now(),
        status: 'pending',
        severity: 'medium',
      });
      alert('Incident report submitted');
      setShowIncidentForm(false);
      setIncidentData({ type: '', description: '' });
    } catch (error) {
      console.error('Error submitting incident:', error);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">Communication</h2>
      </div>

      {/* Emergency Panic Button */}
      {showPanicButton && (
        <div className="bg-red-500/20 border border-red-500 rounded-lg p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertTriangle className="w-8 h-8 text-red-400" />
              <div>
                <h3 className="text-xl font-semibold text-white">Emergency Panic Button</h3>
                <p className="text-sm text-gray-400">Alert supervisors in case of emergency</p>
              </div>
            </div>
            <button
              onClick={handlePanicButton}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-semibold rounded-lg transition-colors"
            >
              PANIC ALERT
            </button>
          </div>
        </div>
      )}

      {/* Incident Reporting */}
      <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <FileText className="w-6 h-6 text-primary-400" />
            <h3 className="text-xl font-semibold text-white">Incident Reporting</h3>
          </div>
          <button
            onClick={() => setShowIncidentForm(!showIncidentForm)}
            className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors"
          >
            {showIncidentForm ? 'Cancel' : 'Report Incident'}
          </button>
        </div>

        {showIncidentForm && (
          <div className="space-y-4 mt-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Incident Type
              </label>
              <input
                type="text"
                value={incidentData.type}
                onChange={(e) => setIncidentData({ ...incidentData, type: e.target.value })}
                placeholder="e.g., Equipment malfunction, Safety hazard"
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Description
              </label>
              <textarea
                value={incidentData.description}
                onChange={(e) => setIncidentData({ ...incidentData, description: e.target.value })}
                placeholder="Describe the incident in detail..."
                rows={4}
                className="w-full px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
            <button
              onClick={handleIncidentReport}
              className="w-full px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-lg transition-colors"
            >
              Submit Report
            </button>
          </div>
        )}
      </div>

      {/* Messaging */}
      <div className="bg-gray-800 rounded-lg border border-gray-700 flex flex-col" style={{ height: '500px' }}>
        <div className="p-4 border-b border-gray-700">
          <div className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-primary-400" />
            <h3 className="text-lg font-semibold text-white">Messages</h3>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.length === 0 ? (
            <div className="text-center text-gray-400 mt-8">
              <MessageSquare className="w-12 h-12 mx-auto mb-2 opacity-50" />
              <p>No messages yet</p>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`p-3 rounded-lg ${
                  msg.from === user?.uid
                    ? 'bg-primary-600/20 ml-auto max-w-xs'
                    : 'bg-gray-700 mr-auto max-w-xs'
                }`}
              >
                <p className="text-white text-sm">{msg.message}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {msg.timestamp.toLocaleTimeString()}
                </p>
              </div>
            ))
          )}
        </div>

        <div className="p-4 border-t border-gray-700">
          <div className="flex gap-2">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type a message..."
              className="flex-1 px-4 py-2 bg-gray-700 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
            />
            <button
              onClick={handleSendMessage}
              className="px-6 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-lg transition-colors flex items-center gap-2"
            >
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Communication;

