        // Global state
        let currentUser = null;
        let userType = null;

        // Tab switching
        function switchTab(tab) {
            document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
            event.target.classList.add('active');
            
            if (tab === 'patient') {
                document.getElementById('patientLogin').classList.remove('hidden');
                document.getElementById('adminLogin').classList.add('hidden');
            } else {
                document.getElementById('patientLogin').classList.add('hidden');
                document.getElementById('adminLogin').classList.remove('hidden');
            }
        }

        // OTP functionality
        function sendOTP(type) {
            const phone = type === 'patient' ? 
                document.getElementById('patientPhone').value : 
                document.getElementById('adminPhone').value;
            
            const name = type === 'patient' ? 
                document.getElementById('patientName').value : '';

            if (!phone || (type === 'patient' && !name)) {
                showNotification('Please fill in all required fields', 'error');
                return;
            }

            // Simulate OTP sending
            const otpSection = type === 'patient' ? 'otpSection' : 'adminOtpSection';
            document.getElementById(otpSection).classList.remove('hidden');
            
            showNotification(`OTP sent to ${phone}`, 'success');
            
            // For demo purposes, show the OTP
            setTimeout(() => {
                showNotification('Demo OTP: 123456', 'info');
            }, 1000);
        }

        function verifyOTP(type) {
            const otpCode = type === 'patient' ? 
                document.getElementById('otpCode').value : 
                document.getElementById('adminOtpCode').value;

            if (otpCode === '123456') {
                currentUser = type === 'patient' ? 
                    document.getElementById('patientName').value : 
                    'Admin';
                userType = type;
                
                showNotification('Login successful!', 'success');
                
                setTimeout(() => {
                    document.getElementById('loginSection').classList.add('hidden');
                    
                    if (type === 'patient') {
                        document.getElementById('welcomeName').textContent = currentUser;
                        document.getElementById('patientDashboard').classList.remove('hidden');
                    } else {
                        document.getElementById('adminDashboard').classList.remove('hidden');
                    }
                }, 1000);
            } else {
                showNotification('Invalid OTP. Please try again.', 'error');
            }
        }

        function voiceOTPConfirmation() {
            const otpCode = document.getElementById('otpCode').value;
            if (otpCode) {
                showNotification(`Voice confirmation: Is your OTP ${otpCode}? Press verify if correct.`, 'info');
                
                // Simulate text-to-speech
                if ('speechSynthesis' in window) {
                    const utterance = new SpeechSynthesisUtterance(`Is your OTP ${otpCode}?`);
                    speechSynthesis.speak(utterance);
                }
            } else {
                showNotification('Please enter OTP first', 'error');
            }
        }

        // Dashboard functions
        function emergencyCall() {
            showNotification('Emergency call connecting to admin...', 'error');
            // Simulate emergency call
            setTimeout(() => {
                alert('Emergency call connected! Admin will be with you shortly.');
            }, 2000);
        }

        function showReminders() {
            document.getElementById('reminderModal').style.display = 'flex';
        }

        function showBookings() {
            document.getElementById('bookingModal').style.display = 'flex';
        }

        function trackService() {
            document.getElementById('trackingModal').style.display = 'flex';
        }

        function showServices() {
            document.getElementById('servicesModal').style.display = 'flex';
        }

        function showFeedback() {
            showNotification('Feedback system opening...', 'info');
            // Simulate feedback system
            setTimeout(() => {
                alert('Rate your last service:\n⭐⭐⭐⭐⭐\nThank you for your feedback!');
            }, 1000);
        }

        function medicineRecommendation() {
            showNotification('Medicine recommendation system...', 'info');
            setTimeout(() => {
                alert('Based on your history:\n• For headache: Paracetamol 500mg\n• For acidity: Antacid tablets\n• For cold: Steam inhalation\n\n⚠️ Always consult your doctor before taking any medication.');
            }, 1000);
        }

        function bookService(service) {
            showNotification(`Booking ${service}... Redirecting to booking form.`, 'success');
            closeModal('servicesModal');
        }

        // Admin functions
        function registerPatient() {
            const name = document.getElementById('newPatientName').value;
            const phone = document.getElementById('newPatientPhone').value;
            const service = document.getElementById('newPatientService').value;

            if (name && phone && service) {
                showNotification(`Patient ${name} registered successfully!`, 'success');
                // Clear form
                document.getElementById('newPatientName').value = '';
                document.getElementById('newPatientPhone').value = '';
                document.getElementById('newPatientService').value = '';
            } else {
                showNotification('Please fill in all fields', 'error');
            }
        }

        function manageSchedules() {
            showNotification('Opening schedule management...', 'info');
            setTimeout(() => {
                alert('Schedule Management:\n• 15 pending reminders\n• 8 upcoming appointments\n• 3 overdue follow-ups\n\nAll notifications have been sent via SMS and voice calls.');
            }, 1000);
        }

        // Voice control
        function startVoiceControl() {
            if ('webkitSpeechRecognition' in window) {
                const recognition = new webkitSpeechRecognition();
                recognition.continuous = false;
                recognition.interimResults = false;
                recognition.lang = 'en-US';

                recognition.onstart = function() {
                    showNotification('Listening... Speak now!', 'info');
                };

                recognition.onresult = function(event) {
                    const command = event.results[0][0].transcript.toLowerCase();
                    processVoiceCommand(command);
                };

                recognition.onerror = function() {
                    showNotification('Voice recognition error. Please try again.', 'error');
                };

                recognition.start();
            } else {
                showNotification('Voice recognition not supported in this browser', 'error');
            }
        }

        function processVoiceCommand(command) {
            if (command.includes('emergency')) {
                emergencyCall();
            } else if (command.includes('reminder')) {
                showReminders();
            } else if (command.includes('booking')) {
                showBookings();
            } else if (command.includes('service')) {
                showServices();
            } else if (command.includes('track')) {
                trackService();
            } else if (command.includes('feedback')) {
                showFeedback();
            } else if (command.includes('medicine')) {
                medicineRecommendation();
            } else if (command.includes('logout')) {
                logout();
            } else {
                showNotification(`Command "${command}" not recognized. Try: emergency, reminders, bookings, services, tracking, feedback, medicine, or logout.`, 'info');
            }
        }

        // Utility functions
        function showNotification(message, type = 'success') {
            const notificationBar = document.getElementById('notificationBar');
            notificationBar.textContent = message;
            notificationBar.className = `notification-bar show ${type}`;
            
            // Auto-hide after 3 seconds
            setTimeout(() => {
                notificationBar.classList.remove('show');
            }, 3000);
        }

        function closeModal(modalId) {
            document.getElementById(modalId).style.display = 'none';
        }

        function logout() {
            currentUser = null;
            userType = null;
            
            // Hide dashboards
            document.getElementById('patientDashboard').classList.add('hidden');
            document.getElementById('adminDashboard').classList.add('hidden');
            
            // Show login section
            document.getElementById('loginSection').classList.remove('hidden');
            
            // Clear forms
            document.getElementById('patientName').value = '';
            document.getElementById('patientPhone').value = '';
            document.getElementById('otpCode').value = '';
            document.getElementById('adminId').value = '';
            document.getElementById('adminPhone').value = '';
            document.getElementById('adminOtpCode').value = '';
            
            // Hide OTP sections
            document.getElementById('otpSection').classList.add('hidden');
            document.getElementById('adminOtpSection').classList.add('hidden');
            
            showNotification('Logged out successfully', 'info');
        }

        // Auto-reminders simulation
        function startReminderSystem() {
            if (currentUser && userType === 'patient') {
                // Simulate medicine reminders every 30 seconds for demo
                setInterval(() => {
                    if (currentUser && userType === 'patient') {
                        showNotification('⏰ Medicine Reminder: Time to take your diabetes medication!', 'info');
                        
                        // Simulate voice reminder
                        if ('speechSynthesis' in window) {
                            const utterance = new SpeechSynthesisUtterance('Time to take your diabetes medication');
                            speechSynthesis.speak(utterance);
                        }
                    }
                }, 30000);
            }
        }

        // Initialize app
        document.addEventListener('DOMContentLoaded', function() {
            // Auto-start reminder system when user logs in
            const originalVerifyOTP = verifyOTP;
            verifyOTP = function(type) {
                originalVerifyOTP(type);
                if (type === 'patient') {
                    setTimeout(startReminderSystem, 2000);
                }
            };

            // Close modals when clicking outside
            window.onclick = function(event) {
                const modals = document.querySelectorAll('.modal');
                modals.forEach(modal => {
                    if (event.target === modal) {
                        modal.style.display = 'none';
                    }
                });
            };

            // Simulate SMS notifications for non-smartphone users
            function simulateSMSNotification() {
                console.log('SMS Notification sent: Medicine reminder for 2:00 PM');
                console.log('Auto-call scheduled for re-checkup reminder');
            }

            // Simulate emergency number availability
            function setupEmergencyNumber() {
                console.log('Emergency number 123-456-7890 is active and monitored');
            }

            simulateSMSNotification();
            setupEmergencyNumber();

            // Show welcome message
            showNotification('Welcome to DiagnoEasy Connect! Please log in to continue.', 'info');
        });

        // Additional utility functions for enhanced functionality
        
        // Prescription parsing simulation
        function parsePrescription(prescriptionText) {
            // Simulate AI-powered prescription parsing
            const medicines = [
                { name: 'Metformin', time: '8:00 AM', frequency: 'Daily' },
                { name: 'Amlodipine', time: '2:00 PM', frequency: 'Daily' },
                { name: 'Vitamin D', time: '8:00 PM', frequency: 'Weekly' }
            ];
            return medicines;
        }

        // Service provider location simulation
        function updateProviderLocation() {
            // Simulate real-time GPS tracking
            const providers = [
                { name: 'Dr. Patel', lat: 22.5726, lng: 88.3639, status: 'En route' },
                { name: 'Nurse Rita', lat: 22.5744, lng: 88.3629, status: 'At location' },
                { name: 'Lab Tech', lat: 22.5736, lng: 88.3640, status: 'Collecting samples' }
            ];
            return providers;
        }

        // Feedback system
        function submitFeedback(rating, comments, serviceId) {
            // Simulate feedback submission
            console.log(`Feedback submitted: Rating ${rating}/5, Comments: ${comments}, Service: ${serviceId}`);
            showNotification('Thank you for your feedback!', 'success');
        }

        // Medicine recommendation engine
        function getMedicineRecommendation(symptoms, history) {
            const recommendations = {
                'headache': 'Paracetamol 500mg - Take with water after meals',
                'fever': 'Paracetamol 650mg - Every 6 hours, maximum 4 doses per day',
                'acidity': 'Antacid tablets - 1 tablet after meals',
                'cold': 'Steam inhalation, warm water, rest'
            };
            return recommendations;
        }

        // Admin dashboard real-time updates
        function updateAdminDashboard() {
            if (userType === 'admin') {
                // Simulate real-time updates
                setTimeout(() => {
                    console.log('Admin dashboard updated with latest patient data');
                }, 5000);
            }
        }

        // Accessibility features for elderly users
        function enableAccessibilityFeatures() {
            // Large text mode
            document.body.style.fontSize = '18px';
            
            // High contrast mode option
            function toggleHighContrast() {
                document.body.classList.toggle('high-contrast');
            }
            
            // Voice navigation
            function enableVoiceNavigation() {
                document.addEventListener('keydown', function(e) {
                    if (e.key === ' ') { // Spacebar for voice control
                        startVoiceControl();
                    }
                });
            }
            
            enableVoiceNavigation();
        }

        // Call enableAccessibilityFeatures on page load
        window.addEventListener('load', enableAccessibilityFeatures);