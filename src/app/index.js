import React, { useEffect, useMemo, useState } from 'react';
import {
  SectionList,
  FlatList,
  ActivityIndicator,
  TextInput,
  Pressable,
  Switch,
  View,
  Text,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import SpiderManCard from '../components/SpiderManCard';

const VALID_CREDENTIALS = {
  aradhana: 'webhead123',
  peter: 'spider123',
  mj: 'venom123',
};

const STORAGE_KEY = 'spiderverse_custom_posts_v1';
let memoryCustomPosts = [];

function loadSavedCustomPosts() {
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          memoryCustomPosts = parsed;
          return parsed;
        }
      }
    }
  } catch (err) {
    console.error('Failed to load saved posts:', err);
  }
  return memoryCustomPosts;
}

function saveCustomPosts(posts) {
  memoryCustomPosts = posts;
  try {
    if (Platform.OS === 'web' && typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    }
  } catch (err) {
    console.error('Failed to save posts:', err);
  }
}

const spiderVerseSections = [
  {
    title: 'Earth-120703 · Web-Slingers',
    accent: '#ff2e93',
    data: [
      {
        id: 'spider-man',
        name: 'Spider-Man',
        power: 95,
        universe: 'Earth-120703',
        role: 'WEB-SLINGER',
        accentColor: '#ff2e93',
        image: require('../../assets/images/spiderman.png.jpeg'),
        summary: 'Agile street-level hero with web-shooters and spider-sense.',
        moves: ['Web-Shoot', 'Spider-Sense', 'Acrobatic Kick', 'Wall-Crawl'],
        weaknesses: ['Sound Waves', 'Ethyl Chloride'],
        alias: 'Peter Parker',
        baseOfOperations: 'Queens & Manhattan, NYC',
        bio: 'Quick-witted photographer who builds his own mechanical web-shooters and protects New York with speed, agility, and humor.',
      },
    ],
  },
  {
    title: 'Earth-616 · Bio-Electric Ops',
    accent: '#ff5e3a',
    data: [
      {
        id: 'spider-woman',
        name: 'Spider-Woman',
        power: 92,
        universe: 'Earth-616',
        role: 'VENOM-BLAST',
        accentColor: '#ff5e3a',
        image: require('../../assets/images/spiderwoman.png.jpeg'),
        summary: 'Bio-electric strikes, flight, and pheromone control.',
        moves: ['Venom Blast', 'Bio-Electric Shield', 'Glide', 'Pheromone Control'],
        weaknesses: ['Overcharge', 'Heavy Armor'],
        alias: 'MJ',
        baseOfOperations: 'San Francisco / Global Ops',
        bio: 'Espionage specialist with bio-electric venom blasts, gliding membranes, and covert combat training.',
      },
    ],
  },
];

const spiderIntelLogs = [
  {
    title: 'Queens Patrol · Web-Fluid Telemetry',
    body: 'Mechanical shooters calibrated near Midtown; zero cartridge drift across 40-meter swings.',
  },
  {
    title: 'Oscorp Tower · Perimeter Ping',
    body: 'Spider-Sense triggered on upper lab floor—rerouting via East River suspension cables.',
  },
  {
    title: 'Daily Bugle · Headline Watch',
    body: 'JJJ demands photos of Earth-120703 suit upgrades; keeping identity off the wire.',
  },
  {
    title: 'Brooklyn Bridge · Traffic Relay',
    body: 'Anchored two falling girders and cleared the south lane before EMS arrived.',
  },
  {
    title: 'Earth-616 · Bio-Electric Sync',
    body: 'Spider-Woman confirmed clean frequency handoff with San Francisco ops.',
  },
  {
    title: 'Subway Line 7 · Acoustic Alert',
    body: 'High-frequency rail screech noted; switching to insulated visor dampeners.',
  },
  {
    title: 'Harbor Pier 4 · Dock Manifest',
    body: 'Unmarked crate flagged for cross-universe residue; awaiting forensic scan.',
  },
  {
    title: 'Central Park · Night Sweep',
    body: 'Rooftop drone decoy disabled; no hostile tech signatures left in sector.',
  },
  {
    title: 'Midtown High · Lab Notes',
    body: 'Polymer tensile test passed at 3.2x baseline; updating reserve cartridges.',
  },
  {
    title: 'Sanctum Edge · Rift Check',
    body: 'Minor shimmer detected—holding position until backup arrives.',
  },
];

function CardSeparator() {
  return (
    <View style={styles.separatorWrap}>
      <View style={styles.separatorLine} />
      <Text style={styles.separatorLabel}>👾 WEB-LINE 👾</Text>
      <View style={styles.separatorLine} />
    </View>
  );
}

function LockedRoster({ theme }) {
  return (
    <View
      style={[
        styles.emptyCard,
        { backgroundColor: theme.surface, borderColor: '#ff2e93' },
      ]}
    >
      <Text style={[styles.emptyTitle, { color: theme.heading }]}>
        Roster Locked
      </Text>
      <Text style={[styles.emptyText, { color: theme.text }]}>
        Log in above to unlock and view the Spider-Verse hero cards.
      </Text>
    </View>
  );
}

function EmptyRoster({ theme }) {
  return (
    <View
      style={[
        styles.emptyCard,
        { backgroundColor: theme.surface, borderColor: '#ff2e93' },
      ]}
    >
      <Text style={[styles.emptyTitle, { color: theme.heading }]}>
        No heroes match that filter
      </Text>
      <Text style={[styles.emptyText, { color: theme.text }]}>
        Clear the search input to bring the Spider-Verse roster back.
      </Text>
    </View>
  );
}

function RosterFooter({
  theme,
  postList,
  isLoading,
  refreshing,
  onRefresh,
  postTitle,
  setPostTitle,
  postBody,
  setPostBody,
  isPosting,
  postStatus,
  errorMessage,
  onAddPost,
}) {
  return (
    <View style={styles.footerWrap}>
      <View
        style={[
          styles.feedSection,
          { backgroundColor: theme.inputBg, borderColor: theme.border },
        ]}
      >
        <View
          style={[
            styles.composerCard,
            { backgroundColor: theme.surface, borderColor: theme.border },
          ]}
        >
          <Text style={[styles.feedHeading, { color: theme.heading }]}>
            Submit Spider-Intel (POST)
          </Text>
          <TextInput
            value={postTitle}
            onChangeText={setPostTitle}
            placeholder="Post title (e.g. Queens Web-Line Check)"
            placeholderTextColor={theme.placeholder}
            style={[
              styles.composerInput,
              { backgroundColor: theme.inputBg, color: theme.text },
            ]}
          />
          <TextInput
            value={postBody}
            onChangeText={setPostBody}
            placeholder="Post body..."
            placeholderTextColor={theme.placeholder}
            style={[
              styles.composerInput,
              { backgroundColor: theme.inputBg, color: theme.text },
            ]}
          />
          <Pressable
            onPress={onAddPost}
            disabled={isPosting}
            style={[
              styles.loginButton,
              isPosting ? styles.refreshButtonDisabled : null,
            ]}
          >
            <Text style={styles.loginButtonText}>
              {isPosting ? 'Adding...' : 'Add Post'}
            </Text>
          </Pressable>
          {errorMessage ? (
            <Text style={styles.errorText}>{errorMessage}</Text>
          ) : null}
          {postStatus ? (
            <Text style={[styles.statusText, { color: theme.heading }]}>
              {postStatus}
            </Text>
          ) : null}
        </View>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.heading} />
            <Text style={[styles.loadingText, { color: theme.text }]}>
              Loading...
            </Text>
          </View>
        ) : (
          <FlatList
            data={postList}
            keyExtractor={(item) => String(item.id)}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <View
                style={[
                  styles.postCard,
                  { backgroundColor: theme.surface, borderColor: theme.border },
                ]}
              >
                <Text style={[styles.postTitle, { color: theme.heading }]}>
                  {item.title}
                </Text>
                <Text style={[styles.postBody, { color: theme.text }]}>
                  {item.body}
                </Text>
              </View>
            )}
            ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
            ListEmptyComponent={
              <Text style={[styles.emptyText, { color: theme.text }]}>
                No posts found
              </Text>
            }
            ListHeaderComponent={
              <View style={styles.feedHeaderRow}>
                <Text style={[styles.feedHeading, { color: theme.heading }]}>
                  Post List ({postList.length})
                </Text>
                <Pressable
                  onPress={onRefresh}
                  disabled={refreshing}
                  style={[
                    styles.refreshButton,
                    refreshing ? styles.refreshButtonDisabled : null,
                  ]}
                >
                  <Text style={styles.refreshButtonText}>
                    {refreshing ? 'Refreshing...' : 'Refresh'}
                  </Text>
                </Pressable>
              </View>
            }
            ListFooterComponent={
              <Text style={[styles.feedFooter, { color: theme.text }]}>
                End of List
              </Text>
            }
          />
        )}
      </View>

      <View
        style={[
          styles.footerCard,
          { backgroundColor: theme.surface, borderColor: '#ff2e93' },
        ]}
      >
        <Text style={[styles.footerTitle, { color: theme.heading }]}>
          End of Spider-Verse Roster
        </Text>
        <Text style={[styles.footerText, { color: theme.text }]}>🕷️</Text>
      </View>
    </View>
  );
}

export default function Index() {
  const [query, setQuery] = useState('');
  const [dispatchNote, setDispatchNote] = useState('');
  const [isLightMode, setIsLightMode] = useState(false);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');

  const [postList, setPostList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [postStatus, setPostStatus] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  function buildFetchedPosts(rawData, limit) {
    return rawData.slice(0, limit).map((post, index) => {
      const intel = spiderIntelLogs[index % spiderIntelLogs.length];
      const cycleLabel = index >= spiderIntelLogs.length ? ' · Synced' : '';
      return {
        id: `fetched-${post.id ?? index + 1}`,
        isCustomPost: false,
        title: `#${index + 1} · ${intel.title}${cycleLabel}`,
        body: intel.body,
      };
    });
  }

  function mergeWithSavedCustomPosts(fetchedPosts) {
    const savedCustom = loadSavedCustomPosts();
    const numberedCustom = savedCustom.map((item, idx) => ({
      ...item,
      isCustomPost: true,
      title: `#${fetchedPosts.length + idx + 1} · ${item.rawTitle || item.title}`,
    }));
    return [...fetchedPosts, ...numberedCustom];
  }

  async function fetchData(limit = 20) {
    setErrorMessage('');
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts?_limit=${limit}`
      );
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const fetchedPosts = buildFetchedPosts(data, limit);
      setPostList(mergeWithSavedCustomPosts(fetchedPosts));
      setIsLoading(false);
    } catch (error) {
      console.error('Error fetching posts:', error);
      const fallbackPosts = Array.from({ length: limit }, (_, index) => {
        const intel = spiderIntelLogs[index % spiderIntelLogs.length];
        const cycleLabel = index >= spiderIntelLogs.length ? ' · Synced' : '';
        return {
          id: `fallback-${index + 1}`,
          isCustomPost: false,
          title: `#${index + 1} · ${intel.title}${cycleLabel}`,
          body: intel.body,
        };
      });
      setPostList(mergeWithSavedCustomPosts(fallbackPosts));
      setErrorMessage('Could not reach API. Showing cached posts.');
      setIsLoading(false);
    }
  }

  async function handleRefresh() {
    setRefreshing(true);
    await fetchData(20);
    setRefreshing(false);
  }

  async function addPost() {
    const cleanTitle = postTitle.trim();
    const cleanBody = postBody.trim();

    if (!cleanTitle || !cleanBody) {
      setPostStatus('');
      setErrorMessage('Enter both a title and a body first.');
      return;
    }

    setIsPosting(true);
    setErrorMessage('');
    setPostStatus('Sending POST & refreshing...');

    try {
      const response = await fetch(
        'https://jsonplaceholder.typicode.com/posts',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            title: cleanTitle,
            body: cleanBody,
            userId: 1,
          }),
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const newPost = await response.json();
      const rawTitle = newPost.title || cleanTitle;
      const currentCustom = loadSavedCustomPosts();
      const updatedCustom = [
        ...currentCustom,
        {
          id: `custom-${newPost.id ?? 'post'}-${Date.now()}`,
          rawTitle,
          title: rawTitle,
          body: newPost.body || cleanBody,
          isCustomPost: true,
        },
      ];
      saveCustomPosts(updatedCustom);

      setPostTitle('');
      setPostBody('');
      setRefreshing(true);
      await fetchData(20);
      setRefreshing(false);
      const nextNum = 20 + updatedCustom.length;
      setPostStatus(`Added #${nextNum} at the end and saved.`);
    } catch (error) {
      console.error('Error creating post:', error);
      const rawTitle = `${cleanTitle} (Local Fallback)`;
      const currentCustom = loadSavedCustomPosts();
      const updatedCustom = [
        ...currentCustom,
        {
          id: `local-${Date.now()}`,
          rawTitle,
          title: rawTitle,
          body: cleanBody,
          isCustomPost: true,
        },
      ];
      saveCustomPosts(updatedCustom);

      setPostTitle('');
      setPostBody('');
      setRefreshing(true);
      await fetchData(20);
      setRefreshing(false);
      const nextNum = 20 + updatedCustom.length;
      setErrorMessage(`API error (${error.message}) — saved locally.`);
      setPostStatus(`Added #${nextNum} at the end.`);
    } finally {
      setIsPosting(false);
    }
  }

  useEffect(() => {
    fetchData(20);
  }, []);

  const theme = isLightMode
    ? {
        bg: '#fff7ed',
        surface: '#ffffff',
        inputBg: '#fff1e6',
        text: '#1f1235',
        placeholder: 'rgba(31, 18, 53, 0.55)',
        heading: '#c2410c',
        border: '#ff2e93',
      }
    : {
        bg: '#120826',
        surface: '#241047',
        inputBg: '#1b0b36',
        text: '#f5efff',
        placeholder: 'rgba(245, 239, 255, 0.55)',
        heading: '#ffd166',
        border: '#ff5e3a',
      };

  const filteredSections = useMemo(() => {
    if (!isLoggedIn) return [];

    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return spiderVerseSections;

    return spiderVerseSections
      .map((section) => ({
        ...section,
        data: section.data.filter(
          (hero) =>
            hero.name.toLowerCase().includes(trimmed) ||
            hero.role.toLowerCase().includes(trimmed) ||
            hero.universe.toLowerCase().includes(trimmed)
        ),
      }))
      .filter((section) => section.data.length > 0);
  }, [isLoggedIn, query]);

  function validateForm() {
    const nextErrors = {};

    if (!username.trim()) {
      nextErrors.username = 'Username is required';
    }
    if (!password.trim()) {
      nextErrors.password = 'Password is required';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function handleSubmit() {
    if (!validateForm()) {
      setIsLoggedIn(false);
      setStatusMessage('');
      return;
    }

    const trimmedUsername = username.trim();
    const expectedPassword = VALID_CREDENTIALS[trimmedUsername.toLowerCase()];

    if (!expectedPassword || password !== expectedPassword) {
      setIsLoggedIn(false);
      setStatusMessage('');
      setErrors({ password: 'Invalid username or password' });
      return;
    }

    setUsername('');
    setPassword('');
    setErrors({});
    setIsLoggedIn(true);
    setStatusMessage(`Submitted & signed in as ${trimmedUsername}`);
    fetchData(20);
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setErrors({});
    setQuery('');
    setStatusMessage('Signed out. Cards are hidden.');
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: theme.bg }]}
      edges={['top', 'left', 'right']}
    >
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <SectionList
          style={[styles.screen, { backgroundColor: theme.bg }]}
          contentContainerStyle={styles.content}
          sections={filteredSections}
          keyExtractor={(item) => item.id}
          refreshing={refreshing}
          onRefresh={handleRefresh}
          renderItem={({ item }) => <SpiderManCard {...item} />}
          renderSectionHeader={({ section }) => (
            <View
              style={[
                styles.sectionHeader,
                { backgroundColor: theme.inputBg, borderColor: section.accent },
              ]}
            >
              <Text style={[styles.sectionTitle, { color: section.accent }]}>
                {section.title}
              </Text>
            </View>
          )}
          SectionSeparatorComponent={CardSeparator}
          ListEmptyComponent={
            isLoggedIn ? (
              <EmptyRoster theme={theme} />
            ) : (
              <LockedRoster theme={theme} />
            )
          }
          ListHeaderComponent={
            <View
              style={[
                styles.bannerHeader,
                { backgroundColor: theme.surface, borderColor: theme.border },
              ]}
            >
              <Text style={[styles.title, { color: theme.heading }]}>
                Spider-Verse Roster
              </Text>
              <Text style={[styles.subtitle, { color: theme.text }]}>
                Cards stay locked until required fields pass validation.
              </Text>

              <View
                style={[
                  styles.formCard,
                  { backgroundColor: theme.inputBg, borderColor: theme.border },
                ]}
              >
                {isLoggedIn ? (
                  <>
                    <Text style={[styles.statusText, { color: theme.heading }]}>
                      {statusMessage}
                    </Text>
                    <Pressable
                      onPress={handleLogout}
                      style={[styles.loginButton, styles.logoutButton]}
                    >
                      <Text style={styles.loginButtonText}>Logout</Text>
                    </Pressable>
                  </>
                ) : (
                  <>
                    <Image
                      source={require('../../assets/images/spiderman.png.jpeg')}
                      style={styles.formEmblem}
                      resizeMode="cover"
                    />

                    <Text style={[styles.label, { color: theme.heading }]}>
                      Username
                    </Text>
                    <TextInput
                      value={username}
                      onChangeText={(text) => {
                        setUsername(text);
                        if (errors.username) {
                          setErrors((prev) => ({ ...prev, username: undefined }));
                        }
                      }}
                      placeholder="Enter your username"
                      placeholderTextColor={theme.placeholder}
                      autoCapitalize="none"
                      autoCorrect={false}
                      style={[
                        styles.formInput,
                        { backgroundColor: theme.surface, color: theme.text },
                        errors.username ? styles.inputError : null,
                      ]}
                    />
                    {errors.username ? (
                      <Text style={styles.errorText}>{errors.username}</Text>
                    ) : null}

                    <Text style={[styles.label, { color: theme.heading }]}>
                      Password
                    </Text>
                    <TextInput
                      value={password}
                      onChangeText={(text) => {
                        setPassword(text);
                        if (errors.password) {
                          setErrors((prev) => ({ ...prev, password: undefined }));
                        }
                      }}
                      placeholder="Enter your password"
                      placeholderTextColor={theme.placeholder}
                      secureTextEntry
                      style={[
                        styles.formInput,
                        { backgroundColor: theme.surface, color: theme.text },
                        errors.password ? styles.inputError : null,
                      ]}
                    />
                    {errors.password ? (
                      <Text style={styles.errorText}>{errors.password}</Text>
                    ) : null}

                    <Pressable onPress={handleSubmit} style={styles.loginButton}>
                      <Text style={styles.loginButtonText}>Login</Text>
                    </Pressable>

                    {statusMessage ? (
                      <Text style={[styles.statusText, { color: theme.heading }]}>
                        {statusMessage}
                      </Text>
                    ) : null}
                  </>
                )}
              </View>

              {isLoggedIn && (
                <>
                  <View style={styles.inputRow}>
                    <TextInput
                      value={query}
                      onChangeText={setQuery}
                      placeholder="Search hero, role, or universe..."
                      placeholderTextColor={theme.placeholder}
                      autoCapitalize="none"
                      autoCorrect={false}
                      maxLength={32}
                      returnKeyType="search"
                      selectionColor="#ff2e93"
                      clearButtonMode="while-editing"
                      style={[
                        styles.searchInput,
                        { backgroundColor: theme.inputBg, color: theme.text },
                      ]}
                    />
                    {query.length > 0 && (
                      <Pressable
                        onPress={() => setQuery('')}
                        style={styles.clearButton}
                      >
                        <Text style={styles.clearButtonText}>Clear</Text>
                      </Pressable>
                    )}
                  </View>

                  <TextInput
                    value={dispatchNote}
                    onChangeText={setDispatchNote}
                    placeholder="Mission dispatch note (multiline)..."
                    placeholderTextColor={theme.placeholder}
                    multiline
                    selectionColor="#ffd166"
                    style={[
                      styles.searchInput,
                      styles.multilineInput,
                      { backgroundColor: theme.inputBg, color: theme.text },
                    ]}
                  />
                </>
              )}

              <View style={styles.switchContainer}>
                <Text style={[styles.switchText, { color: theme.text }]}>
                  Light Mode
                </Text>
                <Switch
                  value={isLightMode}
                  onValueChange={setIsLightMode}
                  trackColor={{ false: '#767577', true: 'lightblue' }}
                  thumbColor="#f4f3f4"
                />
              </View>
            </View>
          }
          ListFooterComponent={
            isLoggedIn ? (
              <RosterFooter
                theme={theme}
                postList={postList}
                isLoading={isLoading}
                refreshing={refreshing}
                onRefresh={handleRefresh}
                postTitle={postTitle}
                setPostTitle={setPostTitle}
                postBody={postBody}
                setPostBody={setPostBody}
                isPosting={isPosting}
                postStatus={postStatus}
                errorMessage={errorMessage}
                onAddPost={addPost}
              />
            ) : null
          }
          stickySectionHeadersEnabled={false}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#120826',
    paddingTop: Platform.OS === 'android' ? 12 : 0,
  },
  keyboardAvoid: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: '#120826',
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 64,
  },
  formCard: {
    marginTop: 14,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1.5,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  formEmblem: {
    width: 96,
    height: 96,
    borderRadius: 48,
    alignSelf: 'center',
    marginBottom: 12,
    borderWidth: 2,
    borderColor: '#ffd166',
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  formInput: {
    height: 40,
    borderColor: '#ddd',
    borderWidth: 1,
    marginBottom: 12,
    padding: 10,
    borderRadius: 8,
    fontSize: 14,
  },
  inputError: {
    borderColor: '#ff4d6d',
  },
  errorText: {
    color: '#ff4d6d',
    fontSize: 12,
    fontWeight: '700',
    marginTop: -6,
    marginBottom: 12,
  },
  loginButton: {
    backgroundColor: '#ff5e3a',
    borderRadius: 10,
    paddingVertical: 11,
    alignItems: 'center',
  },
  logoutButton: {
    marginTop: 12,
    backgroundColor: '#ff2e93',
  },
  loginButtonText: {
    color: '#120826',
    fontSize: 15,
    fontWeight: '900',
  },
  statusText: {
    marginTop: 10,
    fontSize: 12,
    fontWeight: '700',
  },
  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 14,
  },
  searchInput: {
    flex: 1,
    backgroundColor: '#1b0b36',
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: '#ffd166',
    paddingHorizontal: 14,
    paddingVertical: 10,
    color: '#f5efff',
    fontSize: 14,
  },
  multilineInput: {
    flex: undefined,
    minHeight: 100,
    marginTop: 10,
    textAlignVertical: 'top',
    borderColor: '#ff2e93',
  },
  switchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    marginTop: 12,
  },
  switchText: {
    color: '#f5efff',
    fontSize: 16,
    fontWeight: '700',
  },
  clearButton: {
    backgroundColor: '#ff2e93',
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  clearButtonText: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '800',
  },
  sectionHeader: {
    backgroundColor: '#1b0b36',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderWidth: 1.5,
    marginTop: 12,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 0.8,
  },
  separatorWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginVertical: 14,
  },
  separatorLine: {
    flex: 1,
    height: 1.5,
    backgroundColor: 'rgba(255, 209, 102, 0.35)',
  },
  separatorLabel: {
    color: '#ffd166',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
  },
  emptyCard: {
    backgroundColor: '#2a114f',
    borderRadius: 18,
    padding: 24,
    borderWidth: 2,
    borderColor: '#ff2e93',
    alignItems: 'center',
    gap: 6,
  },
  emptyTitle: {
    color: '#ffd166',
    fontSize: 17,
    fontWeight: '900',
  },
  emptyText: {
    color: '#f5efff',
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 19,
  },
  footerWrap: {
    marginTop: 18,
    gap: 14,
  },
  feedSection: {
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    gap: 14,
  },
  composerCard: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    gap: 10,
  },
  composerInput: {
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#ddd',
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  loadingContainer: {
    paddingVertical: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  loadingText: {
    fontSize: 14,
    fontWeight: '700',
  },
  feedHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    gap: 8,
  },
  feedHeading: {
    fontSize: 16,
    fontWeight: '900',
  },
  refreshButton: {
    backgroundColor: '#ff5e3a',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  refreshButtonDisabled: {
    opacity: 0.65,
  },
  refreshButtonText: {
    color: '#120826',
    fontSize: 12,
    fontWeight: '900',
  },
  postCard: {
    borderRadius: 14,
    padding: 14,
    borderWidth: 1.5,
    gap: 6,
  },
  postTitle: {
    fontSize: 15,
    fontWeight: '800',
  },
  postBody: {
    fontSize: 13,
    lineHeight: 19,
  },
  feedFooter: {
    fontSize: 12,
    fontWeight: '700',
    textAlign: 'center',
    marginTop: 12,
  },
  footerCard: {
    backgroundColor: '#241047',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1.5,
    borderColor: '#ff2e93',
    alignItems: 'center',
    gap: 4,
  },
  footerTitle: {
    color: '#ffd166',
    fontSize: 14,
    fontWeight: '900',
  },
  footerText: {
    color: '#f5efff',
    fontSize: 18,
    textAlign: 'center',
  },
  bannerHeader: {
    backgroundColor: '#241047',
    borderRadius: 22,
    padding: 18,
    borderWidth: 2,
    borderColor: '#ff5e3a',
    marginBottom: 16,
  },
  title: {
    color: '#ffd166',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: -0.4,
  },
  subtitle: {
    color: '#f5efff',
    fontSize: 13,
    lineHeight: 19,
    marginTop: 4,
  },
});