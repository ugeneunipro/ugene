set(UGENE_PLUGIN_ID hmm2)
set(UGENE_PLUGIN_NAME HMM2)

file(GLOB_RECURSE SRCS src/*.cpp src/*.c src/*.h)

include(${CMAKE_SOURCE_DIR}/cmake/Plugin.cmake)
